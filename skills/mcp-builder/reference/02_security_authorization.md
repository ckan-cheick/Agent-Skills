# Sous-Domaine 02 : Sécurité, Autorisation & Gouvernance MCP

Ce guide synthétise les principes de sécurité, le modèle d'autorisation, le durcissement et la gouvernance par politiques déclaratives pour les déploiements de serveurs et clients MCP.

---

## 1. Modèle d'Autorisation et Consentement Explicite

Dans l'écosystème MCP, le principe fondamental est **l'autorisation humaine dans la boucle (Human-in-the-Loop)** :

```mermaid
sequenceDiagram
    autonumber
    actor User as Utilisateur
    participant LLM as Modèle IA
    participant Client as Client MCP
    participant Server as Serveur MCP

    LLM->>Client: Demande d'exécuter tools/call ("delete_database_record")
    Client->>User: "Autoriser l'outil delete_database_record avec id=42 ?"
    alt Utilisateur approuve
        User->>Client: Approbation accordée
        Client->>Server: tools/call (arguments validés)
        Server-->>Client: Résultat de l'exécution
        Client-->>LLM: Réponse de l'outil
    else Utilisateur refuse
        User->>Client: Refus
        Client-->>LLM: Erreur : Action annulée par l'utilisateur
    end
```

### Principes d'Autorisation :
- **Consentement à grain fin** : Les opérations destructrices (écriture, suppression, envoi d'email, exécution de commande système) ne doivent jamais s'exécuter silencieusement sans validation préalable du client.
- **Délégation minimale** : Ne jamais donner à un serveur MCP des droits administratifs totaux si seule la lecture d'une ressource est requise.

---

## 2. Sécurité des Serveurs Locaux (`stdio`)

Les serveurs locaux s'exécutent comme sous-processus sur la machine de l'utilisateur. Ils doivent respecter des règles strictes de confinement :

### A. Prévention du Path Traversal (Traversée de répertoires)
- **Règle absolue** : Résoudre les chemins absolus et vérifier qu'ils restent confinés dans le répertoire racine autorisé :
```python
import os

ALLOWED_ROOT = os.path.realpath("./workspace")

def resolve_safe_path(user_path: str) -> str:
    target = os.path.realpath(os.path.join(ALLOWED_ROOT, user_path))
    if os.path.commonpath([ALLOWED_ROOT, target]) != ALLOWED_ROOT:
        raise PermissionError(f"Accès refusé hors du dossier racine autorisé : {user_path}")
    return target
```

### B. Masquage et Confinement des Secrets
- Ne jamais journaliser les variables d'environnement confidentielles (`API_KEY`, `TOKEN`, mots de passe).
- Ne jamais renvoyer des clés privées dans les payloads `tools/call` ou `resources/read`.

### C. Confinement des Commandes Système
- Si un serveur MCP exécute des commandes shell, utiliser une **allowlist stricte d'arguments** plutôt qu'une interpolation de chaînes directes (`sh -c "$user_cmd"` est formellement interdit).

---

## 3. Sécurité des Serveurs Distants (`Streamable HTTP` / `SSE`)

Pour les serveurs exposés sur le réseau ou dans le cloud :

1. **Chiffrement TLS 1.3 / HTTPS obligatoire** : Rejeter formellement les connexions HTTP non chiffrées en production.
2. **Authentification par Bearer Token & OAuth 2.0** :
   - Chaque client doit fournir un en-tête `Authorization: Bearer <token>`.
   - Valider la signature et la durée de validité du jeton avant de traiter tout appel JSON-RPC.
3. **Protection contre le Server-Side Request Forgery (SSRF)** :
   - Si le serveur MCP effectue des requêtes HTTP sortantes à la demande du LLM, bloquer les adresses IP privées (`127.0.0.1`, `10.0.0.0/8`, `192.168.0.0/16`, métadonnées cloud `169.254.169.254`).

---

## 4. Protection Contre les Injections de Prompt Indirectes

Lorsqu'un outil MCP lit des données externes (pages web, emails, issues GitHub) :
- Les données retournées peuvent contenir des instructions malveillantes cherchant à détourner le LLM (Prompt Injection).
- **Bonne pratique** : Isoler clairement les données renvoyées dans des balises de contenu explicites (ex: `<untrusted_content>...</untrusted_content>`) et informer le modèle de ne pas exécuter d'instructions système contenues dans ces données.

---

## 5. Gouvernance par Politiques Déclaratives Cedar & Reçus Cryptographiques

Pour les environnements de production et les organisations sensibles, les appels d'outils doivent être interceptés et régis par des politiques déclaratives :

### Architecture de Gouvernance :
```
Agent LLM ──> Passerelle de Gouvernance ──> Évaluation Politique Cedar ──> Serveur MCP
                        │
                        └──> Reçu signé cryptographiquement (Ed25519)
```

### Politique Cedar (`policy.cedar`) :
Le langage **Cedar** (WASM local sans dépendance réseau) permet de définir précisément ce qui est permis ou interdit :

```cedar
// 1. Autoriser les outils de lecture en libre accès
permit(
  principal,
  action == Action::"call_tool",
  resource
) when {
  resource.tool_name in ["read_file", "search_code", "list_directory"]
};

// 2. Interdire strictement les suppressions récursives ou commandes destructrices
forbid(
  principal,
  action == Action::"call_tool",
  resource
) when {
  resource.tool_name in ["execute_command", "delete_file"]
  && resource has args
  && (resource.args.contains("rm -rf") || resource.args.contains("drop table"))
};
```

### Déploiement en Deux Phases :
1. **Mode Shadow (Observation)** : Intercepte les appels d'outils, évalue les règles et consigne les décisions dans les journaux d'audit sans bloquer l'agent. Permet d'observer les comportements réels avant de restreindre.
2. **Mode Enforce (Blocage actif)** : Bloque immédiatement tout appel d'outil non autorisé en renvoyant une erreur structurée au LLM.
3. **Reçus signés Ed25519 (Audit Trail)** : Chaque décision d'autorisation produit un reçu horodaté et signé cryptographiquement garantissant l'intégrité de la chaîne de traçabilité.
