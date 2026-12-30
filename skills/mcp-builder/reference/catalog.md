# MCP Builder Catalog - Index des Sous-Domaines et Capacités
# Format: nom | sous-domaine | description

mcp-core-architecture | spec-architecture | Concepts fondamentaux du Model Context Protocol, modèle Client-Hôte-Serveur, primitives (Tools, Resources, Prompts) et flux JSON-RPC 2.0.
mcp-protocol-versioning | spec-architecture | Gestion des versions du protocole, cycle de vie et spécification de référence 2026-07-28, négociation lors du handshake d'initialisation.
mcp-transports-stdio-streamable | spec-architecture | Transports standard MCP : stdio pour serveurs locaux (processus fils), Streamable HTTP moderne pour serveurs distants/cloud stateless, et SSE hérité.
mcp-primitives-tools | spec-architecture | Définition des outils (tools/list, tools/call), spécification des schémas d'arguments JSON Schema, valeurs de retour textuelles et multimédias.
mcp-primitives-resources | spec-architecture | Définition des ressources lisibles (resources/list, resources/read), URI templates, mime-types et injection passive de contexte pour LLM.
mcp-primitives-prompts | spec-architecture | Modèles de prompts réutilisables (prompts/list, prompts/get), arguments dynamiques et guidage multi-étapes pour agents IA.
mcp-security-authorization | security-authorization | Modèle d'autorisation et de consentement explicite de l'utilisateur avant l'exécution d'un outil sensible ou l'accès à une ressource protégée.
mcp-local-server-security | security-authorization | Sécurisation des serveurs MCP locaux : confinement au système de fichiers (path traversal defense), sandboxing des processus et restriction de privilèges.
mcp-remote-security-oauth | security-authorization | Sécurisation des connexions distantes SSE/HTTP : TLS obligatoire, authentification par Bearer Token, délégation OAuth 2.0 et mitigation SSRF.
mcp-prompt-injection-defense | security-authorization | Protection contre les injections de prompt indirectes via le contenu des outils ou des ressources : validation stricte et assainissement.
mcp-security-cedar-governance | security-authorization | Gouvernance fine par politiques déclaratives Cedar (mode Shadow d'observation vs Enforce de blocage) et reçus signés Ed25519 anti-altération.
mcp-server-python-fastmcp | server-development | Développement rapide et déclaratif de serveurs MCP en Python avec FastMCP (@mcp.tool, @mcp.resource, @mcp.prompt), typage Pydantic et exécution stdio/HTTP.
mcp-server-typescript-modern | server-development | Développement de serveurs MCP en TypeScript avec McpServer moderne, schémas Zod, registerTool, registerResource et structuredContent.
mcp-server-dotnet | server-development | Développement de serveurs MCP d'entreprise en C# / .NET avec Microsoft.Mcp.Core et intégration ASP.NET Core.
mcp-server-golang | server-development | Implémentation de serveurs MCP en Go (mcp-go) pour services réseau haute performance, microservices et faible empreinte mémoire.
mcp-server-rust | server-development | Implémentation de serveurs MCP en Rust (rmcp) avec le runtime async Tokio, garanties de sécurité mémoire et binaires compilés légers.
mcp-server-tool-annotations | server-development | Renseignement des métadonnées d'outils standardisées (readOnlyHint, destructiveHint, idempotentHint, openWorldHint) pour sécuriser l'agent.
mcp-server-build-vs-buy | server-development | Décision architecturale entre développer un serveur sur-mesure ou réutiliser les serveurs officiels (Azure MCP, Foundry MCP, Playwright MCP, GitHub MCP).
mcp-server-local-connect | server-development | Configuration et raccordement d'un serveur local à un client IA (chemin d'exécutable, arguments CLI, variables d'environnement dans le config.json).
mcp-server-remote-connect | server-development | Exposition et raccordement d'un serveur MCP distant via Streamable HTTP, reverse-proxy HTTPS, headers d'authentification et reconnexions.
mcp-client-development | client-development | Conception d'applications clientes MCP : initialisation, découverte des outils exposés (tools/list), routage des appels d'outils et parsing des réponses.
mcp-client-best-practices | client-development | Bonnes pratiques client : gestion des timeouts, pagination des résultats volumineux, gestion granulaire du consentement utilisateur et circuit-breakers.
mcp-agent-skills-synergy | client-development | Combinaison synergique de MCP avec les Agent Skills autonomes : enrichissement du raisonnement LLM avec les données et actions exposées par MCP.
mcp-inspector-overview | inspector-debugging | Présentation et utilisation de l'Inspecteur officiel MCP (npx @modelcontextprotocol/inspector) pour tester et auditer les serveurs en direct.
mcp-inspector-web-client | inspector-debugging | Interface graphique Web de l'Inspecteur MCP : exploration visuelle des outils, saisie assistée des arguments et visualisation des payloads JSON-RPC.
mcp-inspector-cli-client | inspector-debugging | Client en ligne de commande de l'Inspecteur MCP : exécution non interactive de tests d'outils, scripts automatisés de validation et intégration CI/CD.
mcp-inspector-tui-client | inspector-debugging | Interface terminal textuelle (TUI) de l'Inspecteur MCP pour le débogage interactif direct sans lancer de navigateur.
mcp-inspector-mcpdo | inspector-debugging | Utilisation du client de connexion mcpdo pour exécuter des actions MCP et chaîner des commandes dans des workflows shell.
mcp-inspector-flags-config | inspector-debugging | Configuration avancée de l'Inspecteur MCP : drapeaux CLI (--port, --transport, --env, --timeout, --protocol-era) et logs verbeux.
mcp-debugging-recipes | inspector-debugging | Recettes de dépannage des erreurs fréquentes : parse error JSON-RPC, pipes stdio fermés prématurément, chemins Windows / backslashes et variables d'environnement manquantes.
mcp-evaluation-harness | evaluation-benchmarking | Protocole de banc d'essai automatisé pour valider l'utilisabilité réelle d'un serveur MCP par un LLM (scripts/evaluation/evaluation.py).
mcp-evaluation-questions-design | evaluation-benchmarking | Guide pour concevoir 10 questions réalistes, multi-hop, en lecture seule et à réponse vérifiable pour benchmarker son serveur.
mcp-api-wrapper-pattern | api-wrapper-registries | Patterns de conception pour transformer une API REST / GraphQL en serveur MCP atomique avec rate-limiting, retry exponentiel et budgétisation de tokens.
mcp-registries-publishing | api-wrapper-registries | Guide de packaging et publication sur les registres publics (Smithery, Glama, MCP Registry officiel, NPM binaires, PyPI uvx, Docker).
