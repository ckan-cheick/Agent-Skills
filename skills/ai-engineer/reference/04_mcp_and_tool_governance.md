# 04. Model Context Protocol (MCP) & Gouvernance des Outils

> *"Donner un outil à un LLM revient à lui accorder une clé de votre infrastructure. Sans protocole standardisé, validation de schéma et bac à sable étanche, vous construisez une vulnérabilité critique déguisée en intelligence artificielle."*

---

## 1. Qu'est-ce que le Model Context Protocol (MCP) ?

Créé par Anthropic fin 2024 et adopté par l'écosystème open-source, **MCP** est l'équivalent du protocole *LSP (Language Server Protocol)* mais appliqué aux contextes et outils pour modèles d'IA.

```
┌───────────────────────┐
│       LLM CLIENT      │
│  (Claude, Antigravity,│
│   Cursor, Agent Host) │
└───────────┬───────────┘
            │  Protocole MCP unifié (JSON-RPC 2.0 via stdio / SSE)
            ▼
┌────────────────────────────────────────────────────────┐
│                      SERVEURS MCP                      │
│                                                        │
│  ┌─────────────────┐ ┌─────────────────┐ ┌───────────┐ │
│  │  MCP PostgreSQL │ │    MCP GitHub   │ │  MCP Web  │ │
│  │ (Schémas, SQL)  │ │ (PRs, Issues)   │ │ (Browser) │ │
│  └─────────────────┘ └─────────────────┘ └───────────┘ │
└────────────────────────────────────────────────────────┘
```

### Les 3 Primitives d'un Serveur MCP :
1. **Tools (Outils)** : Fonctions exécutables invoquées par le modèle (ex: `query_database`, `create_issue`).
2. **Resources (Ressources)** : Données passives en lecture seule assimilables à des fichiers (ex: `file:///logs/app.log`, schéma BDD).
3. **Prompts (Modèles d'invites)** : Templates pré-rédigés pour guider le modèle sur des tâches spécialisées.

---

## 2. Principes de Conception d'Outils d'Élite

### Règle 1 : La Clarté Sémantique Extrême
La description de l'outil est **l'unique information** que le LLM utilise pour décider s'il doit appeler la fonction.
- ❌ *Mauvais* : `name: "calc", description: "Fait des opérations"`
- ✅ *Optimal* : `name: "calculate_vat_eur", description: "Calcule le montant de la TVA française (20%) et le montant TTC à partir d'un montant HT en euros. Retourne un objet JSON typé."`

### Règle 2 : Typage Strict & Validation de Schéma
Toujours forcer la validation en amont via **JSON Schema**, **Zod** (TypeScript) ou **Pydantic** (Python). Si le modèle omet un paramètre obligatoire, le Harness intercepte l'erreur avant l'exécution.

### Règle 3 : Idempotence des Actions Modificatrices
Toute action d'écriture ou de modification doit comporter une clé d'idempotence (`idempotency_key`) pour empêcher qu'un retry automatique ne duplique une commande ou un débit bancaire.

---

## 3. Matrice de Gouvernance & Moindre Privilège

```
                            NIVEAU DE RISQUE DE L'OUTIL
     BAS (Lecture seule)           MOYEN (Écriture interne)      CRITIQUE (Finances / Sup.)
┌───────────────────────────┬───────────────────────────┬───────────────────────────┐
│ • Recherche documentaire  │ • Création de brouillon   │ • Virement bancaire       │
│ • Lecture de logs locaux  │ • Écriture en base dev    │ • Suppression de tables   │
│ • Calculatrice math       │ • Création de branche git │ • Envoi d'email à un client│
├───────────────────────────┼───────────────────────────┼───────────────────────────┤
│    EXÉCUTION AUTONOME     │    CONFIRMATION DOUCE     │   HUMAN-IN-THE-LOOP (HITL) │
│ Le Harness exécute        │ Journalisation détaillée  │ La boucle s'arrête net.   │
│ immédiatement sans arrêt. │ et alerte dans la trace.  │ Demande d'approbation     │
│                           │                           │ explicite à l'humain.     │
└───────────────────────────┴───────────────────────────┴───────────────────────────┘
```

---

## 4. Sandboxing & Isolation de l'Exécution

Quand un agent a accès à l'exécution de code arbitraire (Python, Bash, Node.js) :
1. **Isolation Conteneurisée** : L'environnement doit tourner dans un conteneur éphémère (Docker, Firecracker MicroVM, ou gVisor) détruit après la tâche.
2. **Cloisonnement Réseau (*Network Egress Policy*)** : Bloquer tout accès sortant par défaut ; n'autoriser que les domaines spécifiquement whitelistés pour empêcher l'exfiltration de clés API volées.
3. **Limitation des Ressources** : Plafond CPU (1 vCPU), mémoire RAM (512 Mo) et timeout d'exécution (15 secondes max) pour neutraliser les boucles infinies ou les attaques par déni de service.
