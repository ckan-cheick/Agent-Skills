---
name: mcp-builder
description: "Conçoit, développe, sécurise, teste et publie des serveurs et clients MCP (Model Context Protocol) en TypeScript, Python, C#, Go ou Rust. Couvre l'habillage d'une API existante, le débogage avec MCP Inspector, l'évaluation par LLM et la publication sur les registres. À utiliser pour toute demande liée à MCP : créer un serveur ou un client, ajouter des outils, connecter, inspecter, évaluer ou sécuriser un serveur."
license: Apache-2.0
---

# mcp-builder — Orchestrateur et Builder Model Context Protocol (MCP)

Ce skill est le point d'entrée pour concevoir, implémenter, sécuriser, tester, évaluer, déboguer et publier des applications et outils basés sur le **Model Context Protocol (MCP)**.

Ce skill n'injecte jamais toute la documentation d'un coup : il **analyse la demande et le contexte technique**, consulte le catalogue [`reference/catalog.md`](reference/catalog.md), puis charge **exclusivement** la fiche de référence, les scripts et les exemples nécessaires.

---

## Architecture des Sous-Domaines de Référence

Le répertoire `reference/` contient les guides spécialisés :

1. **`reference/01_spec_architecture.md`** : Architecture globale, rôles Client-Hôte-Serveur, primitives (Tools, Resources, Prompts), transports (`stdio`, `Streamable HTTP`, `SSE`) et cycle de vie de connexion.
2. **`reference/02_security_authorization.md`** : Modèle d'autorisation explicite, confinement au système de fichiers, isolation réseau, remédiation aux injections de prompts, et gouvernance fine par politiques déclaratives **Cedar** (mode Shadow vs Enforce) avec reçus signés **Ed25519**.
3. **`reference/03_server_development.md`** : Guide complet de développement de serveurs en **TypeScript moderne (`McpServer` & `registerTool`)**, **Python (FastMCP & SDK officiel)**, **C# / .NET (`Microsoft.Mcp.Core`)**, **Go** et **Rust**. Annotations d'outils (`readOnlyHint`, etc.), formats doubles (JSON/Markdown) et matrice de décision "Build vs Buy" (Azure MCP, Foundry, Playwright, GitHub).
4. **`reference/04_client_development.md`** : Développement d'applications clientes MCP, configuration des connexions locales et distantes, et intégration synergique avec les **Agent Skills**.
5. **`reference/05_inspector_debugging.md`** : Guide complet de l'outil officiel **MCP Inspector** (modes Web, CLI, TUI, `mcpdo`), flags de configuration, protocol eras et recettes de débogage des flux JSON-RPC.
6. **`reference/06_evaluation_benchmarking.md`** : Protocole d'évaluation automatisé par LLM. Conception de 10 questions réalistes en lecture seule, stress-test des schémas d'outils et exécution du banc de test automatisé avec [`scripts/evaluation/evaluation.py`](scripts/evaluation/evaluation.py).
7. **`reference/07_api_wrapper_and_registries.md`** : Guide pas-à-pas pour convertir une API externe (REST, OpenAPI, GraphQL) en serveur MCP robuste (retry exponentiel, rate limiting, budgétisation des tokens), et distribution sur les registres publics (Smithery, Glama, MCP Registry, npm, PyPI, Docker).

Catalogue indexé complet : [`reference/catalog.md`](reference/catalog.md) — format `nom | sous-domaine | description`. Ne pas lire ce fichier en entier ; utiliser un filtre ou une recherche ciblée par mot-clé.

---

## Déroulé d'Orchestration

### Étape 1 : Analyser la demande de l'utilisateur
Identifier le besoin dominant parmi les axes suivants :
- **Architecture & Spécification** : "Comment fonctionne MCP ?", "Quelle différence entre Tools et Resources ?", "Transports stdio vs Streamable HTTP".
- **Sécurité & Gouvernance** : "Comment sécuriser mon serveur MCP ?", "Politiques Cedar", "Audit trail Ed25519", "Empêcher les modifications hors dossier".
- **Développement Serveur (Polyglotte)** : "Crée un serveur MCP en TypeScript / Python / C# / Go / Rust", "Build vs Buy : Azure/GitHub MCP vs Custom".
- **Pattern API Wrapper & Publication** : "Enveloppe cette API REST en serveur MCP", "Publie sur Smithery ou Glama", "Gère la pagination et le rate limiting".
- **Développement Client & Synergie Agent** : "Comment connecter Claude ou Antigravity à mon serveur ?", "Créer un client MCP", "Combiner MCP avec des Agent Skills".
- **Inspection & Débogage Direct** : "Mon serveur ne répond pas", "Lance l'inspecteur MCP", "Erreur JSON-RPC", "Tester mes outils en direct".
- **Évaluation & Benchmarking LLM** : "Comment tester si mon serveur MCP est performant pour les LLM ?", "Crée 10 questions d'évaluation", "Lance le script de benchmark".

### Étape 2 : Détecter le contexte technique du projet
Examiner la structure du répertoire de travail pour identifier la pile technique :
- Présence de `package.json` / `tsconfig.json` $\rightarrow$ Privilégier **TypeScript moderne (`McpServer`)**.
- Présence de `pyproject.toml` / `requirements.txt` $\rightarrow$ Privilégier **Python FastMCP**.
- Présence de `.csproj` / `.sln` $\rightarrow$ Privilégier **C# / .NET (`Microsoft.Mcp.Core`)**.
- Présence de `go.mod` $\rightarrow$ Privilégier **Go (`mcp-go`)**.
- Présence de `Cargo.toml` $\rightarrow$ Privilégier **Rust (`rmcp`)**.
- Fichiers de configuration de clients (`claude_desktop_config.json`, configurations Antigravity) $\rightarrow$ Axe client / raccordement.

### Étape 3 : Router et charger le sous-domaine pertinent
Consulter [`reference/catalog.md`](reference/catalog.md) avec les mots-clés de la demande pour extraire les fiches exactes :
- Architecture : charger [`reference/01_spec_architecture.md`](reference/01_spec_architecture.md).
- Sécurité & Gouvernance : charger [`reference/02_security_authorization.md`](reference/02_security_authorization.md).
- Création de serveur : charger [`reference/03_server_development.md`](reference/03_server_development.md) et inspecter [`examples/`](examples/).
- API Wrapper & Publication : charger [`reference/07_api_wrapper_and_registries.md`](reference/07_api_wrapper_and_registries.md).
- Client ou Agent Skills : charger [`reference/04_client_development.md`](reference/04_client_development.md).
- Inspection & Débogage : charger [`reference/05_inspector_debugging.md`](reference/05_inspector_debugging.md) et exécuter [`scripts/launch-inspector.ps1`](scripts/launch-inspector.ps1).
- Évaluation automatisée : charger [`reference/06_evaluation_benchmarking.md`](reference/06_evaluation_benchmarking.md) et s'appuyer sur [`scripts/evaluation/evaluation.py`](scripts/evaluation/evaluation.py).

### Étape 4 : Appliquer les standards de qualité et de production
Lors de la génération de code :
- **Nommage des outils** : Préfixe de service obligatoire en snake_case (`{service}_{action}_{resource}`).
- **Annotations d'outils** : Définir systématiquement `readOnlyHint`, `destructiveHint`, `idempotentHint` ou `openWorldHint`.
- **Validation stricte & Typage** : Zod (TS) ou Pydantic (Python), avec descriptions d'arguments précises et exemples concrets.
- **Messages d'erreurs exploitables** : Renvoyer `isError: true` et un message qui indique précisément à l'agent pourquoi l'appel a échoué et comment le corriger.
- **Format double & Pagination** : Gérer `format: "json" | "markdown"` et pagination stricte (`limit`, `offset`/curseur) pour préserver le budget de tokens.
- **Sécurité & Confinement** : Confinement strict des chemins locaux (`path traversal`), masquage des secrets d'environnement et filtres anti-SSRF.

### Étape 5 : Valider par le test et l'évaluation
Toujours proposer les deux niveaux de validation :
1. **Validation interactive** via le script MCP Inspector ([`scripts/launch-inspector.ps1`](scripts/launch-inspector.ps1)).
2. **Banc d'évaluation LLM** via le harness automatisé ([`scripts/evaluation/evaluation.py`](scripts/evaluation/evaluation.py)).

## Sources officielles et mise à jour

La documentation officielle fait foi : ce skill peut avoir pris du retard sur les outils qu'il couvre.

**Quand vérifier la doc** (pas à chaque fois) :
- tu n'es pas sûr d'une API, d'un paramètre, d'une option ou d'une signature ;
- la fonctionnalité dépend d'une version (nouvelle version majeure, dépréciation, migration) ;
- une erreur de compilation ou d'exécution contredit ce skill ;
- le projet utilise une version plus récente que celle supposée ici.

Ne relis pas la doc pour ce qui est stable et que tu maîtrises déjà.

**Comment** : regarde d'abord la version utilisée par le projet (fichier de dépendances ou lockfile), puis lis la page la plus précise parmi les liens ci-dessous (WebFetch, ou un MCP de documentation s'il est disponible). Quand une page a changé ta décision, cite-la dans ta réponse.

**Si la doc contredit ce skill** :
1. Suis la doc pour la tâche en cours.
2. Ne modifie pas ce skill toi-même.
3. En fin de tâche, signale l'écart : « Skill `mcp-builder` à mettre à jour : il dit X, la doc dit maintenant Y (lien) », et propose la modification.
4. Si l'utilisateur accepte, prépare une issue ou une pull request sur https://github.com/ckan-cheick/Agent-Skills.

### Liens officiels

- Spécification MCP (dernière version) : https://modelcontextprotocol.io/specification/latest
- Introduction et guides : https://modelcontextprotocol.io/docs/getting-started/intro
- Index complet de la doc (pour un agent) : https://modelcontextprotocol.io/llms.txt
- MCP Inspector : https://modelcontextprotocol.io/docs/tools/inspector
- SDK TypeScript : https://github.com/modelcontextprotocol/typescript-sdk
- SDK Python (dont FastMCP) : https://github.com/modelcontextprotocol/python-sdk
- SDK C# : https://github.com/modelcontextprotocol/csharp-sdk
- SDK Go : https://github.com/modelcontextprotocol/go-sdk
- SDK Rust : https://github.com/modelcontextprotocol/rust-sdk
- Registre officiel : https://registry.modelcontextprotocol.io

La spécification évolue par versions datées : vérifie la version de spec visée par le client et celle du SDK installé avant de choisir un transport, une capacité ou un mécanisme d'autorisation.
