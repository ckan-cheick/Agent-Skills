# Sous-Domaine 05 : Guide Complet MCP Inspector & Débogage

Ce guide détaille l'utilisation de l'outil officiel **MCP Inspector** (`@modelcontextprotocol/inspector`), ses modes d'interaction, ses drapeaux de configuration et les recettes de résolution d'incidents.

---

## 1. Présentation du MCP Inspector

Le **MCP Inspector** est l'outil officiel de référence fourni par l'écosystème pour inspecter, tester et déboguer les serveurs MCP sans avoir besoin d'écrire de client de test ni d'utiliser une interface de chat LLM complète.

### Lancement direct :
```bash
npx @modelcontextprotocol/inspector <commande_serveur> [arguments...]
```

Exemple avec un serveur Python :
```bash
npx @modelcontextprotocol/inspector python server.py
```

Exemple avec un serveur TypeScript / Node.js :
```bash
npx @modelcontextprotocol/inspector node build/index.js
```

---

## 2. Modes d'Interface Disponibles

L'Inspecteur supporte 4 modes d'interaction adaptés à chaque environnement de développement :

### A. Interface Web Graphique (Web Client)
- **Comportement par défaut** : Lance un serveur web local (généralement sur `http://localhost:5173` ou `http://localhost:3000`) et ouvre un tableau de bord graphique.
- **Fonctionnalités** :
  - Onglet **Tools** : Liste les outils exposés avec leurs schémas, permet de saisir des paramètres dans des formulaires générés automatiquement et d'exécuter les appels en 1 clic.
  - Onglet **Resources** : Explore l'arborescence des ressources, teste la lecture des URI templates et affiche le contenu texte/binaire.
  - Onglet **Prompts** : Visualise les prompts préconfigurés et teste le rendu avec des variables.
  - Onglet **Console / Logs** : Affiche les messages de diagnostic et les trames brutes JSON-RPC 2.0 en temps réel.

### B. Interface Ligne de Commande (CLI Client)
- Conçu pour les pipelines CI/CD et l'automatisation sans interface graphique.
- Permet de lister les outils et d'appeler une commande directement depuis le shell :
```bash
npx @modelcontextprotocol/inspector --cli --list-tools python server.py
```

### C. Interface Utilisateur Textuelle (TUI Client)
- Interface de terminal interactive (style curses/ink), idéale pour travailler en SSH sur un serveur distant sans interface graphique web.

### D. Client de Connexion `mcpdo`
- Utilitaire pour chaîner des commandes MCP dans des scripts shell et exécuter des opérations unitaires rapides.

---

## 3. Drapeaux de Configuration & Options Clés

| Drapeau | Description | Exemple |
| :--- | :--- | :--- |
| `--port <numero>` | Spécifie le port HTTP pour l'interface Web (défaut: 5173). | `--port 8080` |
| `--transport <stdio\|sse>` | Sélectionne le mode de transport du serveur ciblé. | `--transport sse` |
| `--env <KEY=VAL>` | Injecte une variable d'environnement dans le sous-processus serveur. | `--env DB_URL=sqlite:///data.db` |
| `--timeout <secondes>` | Définit le délai d'expiration pour les appels d'outils. | `--timeout 45` |
| `--protocol-era <version>` | Force une version spécifique du protocole pour tester la rétrocompatibilité. | `--protocol-era 2026-07-28` |

---

## 4. Recettes de Dépannage (Debugging Recipes)

### Problème 1 : "JSON-RPC Parse Error" au démarrage
- **Cause fréquente** : Le serveur affiche des messages de log ou des `print()` normaux sur `stdout`. En mode `stdio`, `stdout` est exclusivement réservé aux trames JSON-RPC strictes !
- **Solution** :
  - En Python : Remplacer `print(...)` par `sys.stderr.write(...)` ou utiliser le module `logging` configuré sur `sys.stderr`.
  - En TypeScript : Remplacer `console.log(...)` par `console.error(...)`.

### Problème 2 : Chemins de fichiers & Antislashs sur Windows
- **Cause fréquente** : Les chemins avec antislash `C:\dossier\fichier` créent des erreurs d'échappement dans les chaînes JSON (`\d` ou `\f` sont interprétés comme des caractères de contrôle).
- **Solution** : Toujours normaliser les chemins avec des slashs conventionnels `C:/dossier/fichier` ou doubler les antislashs `C:\\dossier\\fichier`.

### Problème 3 : Le serveur se fige (Hang / Timeout)
- **Cause fréquente** : Une boucle infinie, un verrou de base de données bloqué ou une requête réseau sans timeout dans le corps d'un outil.
- **Solution** :
  1. Lancer l'Inspecteur avec l'onglet logs ouvert pour inspecter la dernière requête JSON-RPC émise.
  2. Ajouter des timeouts explicites sur toutes les requêtes externes dans le code du serveur.
  3. Vérifier que la fonction appelée n'est pas bloquante (utiliser `async`/`await` avec les I/O asynchrones).

### Problème 4 : Outil introuvable lors de l'appel (`Unknown tool`)
- **Cause fréquente** : Désynchronisation entre le nom déclaré dans `tools/list` et le nom vérifié dans le routeur `tools/call` (sensible à la casse).
- **Solution** : Vérifier l'orthographe exacte et utiliser des constantes d'énumération partagées.

