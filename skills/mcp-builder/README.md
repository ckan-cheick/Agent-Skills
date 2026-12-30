# mcp-builder — Orchestrateur et Builder Model Context Protocol (MCP)

`mcp-builder` est un skill pour concevoir, implémenter, sécuriser, tester, évaluer, déboguer et publier des intégrations basées sur le **Model Context Protocol (MCP)** pour **Claude Code** et **Google Antigravity**.

---

## Fonctionnalités Clés

- **Orchestration dynamique & modulaire** : Analyse votre demande et la pile technologique de votre projet pour charger à la demande la fiche technique idoine dans `reference/` sans surcharger le contexte.
- **Support polyglotte exhaustif** :
  - **TypeScript / Node.js** : Utilisation de l'API moderne `McpServer` avec `registerTool`, inférence Zod directe et `structuredContent`.
  - **Python** : FastMCP (développement rapide et déclaratif) et SDK bas-niveau avec modèles Pydantic.
  - **C# / .NET** : `Microsoft.Mcp.Core` et intégration native ASP.NET Core pour environnements enterprise et Azure.
  - **Go & Rust** : `mcp-go` et `rmcp` pour microservices haute performance, faible mémoire (<15 Mo) et latence ultra-faible.
- **Sécurité & Gouvernance Avancée** :
  - Modèle de consentement explicite (Human-in-the-Loop) et confinement strict au système de fichiers (anti-traversal).
  - Politiques déclaratives **Cedar** (mode Shadow d'observation vs Enforce de blocage).
  - Traçabilité infalsifiable par reçus signés cryptographiquement (**Ed25519**).
- **Pattern API Wrapper & Registres** :
  - Conversion standardisée d'APIs REST, GraphQL ou OpenAPI en outils MCP atomiques (gestion rate-limiting, retry exponentiel et budgétisation des tokens).
  - Guide de publication sur **Smithery**, **Glama**, le registre officiel MCP, NPM (`npx`) et PyPI (`uvx`).
- **Outillage & Diagnostic Intégré** :
  - **MCP Inspector** officiel (Web, CLI, TUI, `mcpdo`) via le script automatisé [`scripts/launch-inspector.ps1`](scripts/launch-inspector.ps1).
  - **Banc d'Évaluation Automatisé par LLM** : Harness Python complet ([`scripts/evaluation/evaluation.py`](scripts/evaluation/evaluation.py)) pour tester la réelle utilisabilité de vos outils par une IA via 10 questions complexes en lecture seule.

---

## Structure du Skill

```
mcp-builder/
├── SKILL.md                                 # Guide d'orchestration et routeur principal
├── README.md                                # Ce document
│
├── reference/
│   ├── catalog.md                           # Index complet indexable par mot-clé (nom | domaine | description)
│   ├── 01_spec_architecture.md             # Spécifications, primitives, stdio & Streamable HTTP
│   ├── 02_security_authorization.md         # Sécurité, sandboxing, politiques Cedar & reçus Ed25519
│   ├── 03_server_development.md            # Serveurs polyglottes (TS moderne, Python, C# .NET, Go, Rust)
│   ├── 04_client_development.md            # Clients MCP & intégration synergique Agent Skills
│   ├── 05_inspector_debugging.md            # Diagnostic complet MCP Inspector (Web/CLI/TUI/mcpdo)
│   ├── 06_evaluation_benchmarking.md        # Protocole d'évaluation automatisé par LLM (10 questions de test)
│   └── 07_api_wrapper_and_registries.md     # Pattern API Wrapper REST->MCP & publication registres
│
├── examples/
│   ├── python-fastmcp/                      # Serveur FastMCP avec Pydantic et annotations
│   ├── typescript-server/                   # Serveur TypeScript moderne avec McpServer & Zod
│   └── client-integration/                 # Client autonome d'appel et de consommation d'outils
│
└── scripts/
    ├── launch-inspector.ps1                 # Script PowerShell pour lancer l'Inspecteur MCP en 1 clic
    └── evaluation/                          # Harness d'évaluation automatisé par LLM
        ├── evaluation.py                    # Script de benchmark LLM
        ├── connections.py                   # Connecteurs de transport MCP
        ├── example_evaluation.xml           # Exemple de fichier de benchmark Q/R
        └── requirements.txt                 # Dépendances Python pour l'évaluation
```

---

## Exemples d'Utilisation

Déclenchez ce skill naturellement dans vos prompts :

### 1. Créer un serveur MCP moderne
> *"Crée un serveur MCP en TypeScript moderne pour interroger une API météo"*  
> $\rightarrow$ Charge `reference/03_server_development.md` et génère un serveur `McpServer` avec schémas Zod et annotations `readOnlyHint`.

### 2. Wrapper une API existante et la publier
> *"Transforme mon API REST de gestion de commandes en serveur MCP et prépare sa publication"*  
> $\rightarrow$ Active `reference/07_api_wrapper_and_registries.md` pour implémenter le rate-limiting, la pagination et le packaging Smithery / NPM.

### 3. Évaluer la qualité de vos outils pour les LLMs
> *"Comment m'assurer que mon serveur MCP est facilement utilisable par Claude ou Antigravity ?"*  
> $\rightarrow$ Active `reference/06_evaluation_benchmarking.md` et configure le banc de test `scripts/evaluation/evaluation.py`.

### 4. Sécuriser et gouverner les accès
> *"Configure une politique Cedar pour empêcher la suppression de fichiers par l'agent"*  
> $\rightarrow$ Charge `reference/02_security_authorization.md` et génère une politique `policy.cedar` en mode shadow ou enforce.
