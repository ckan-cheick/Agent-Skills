# Sous-Domaine 04 : Développement de Clients MCP & Agent Skills

Ce guide détaille l'implémentation de clients MCP et les méthodes avancées permettant de combiner les capacités MCP avec les **compétences d'agents autonomes (Agent Skills)**.

---

## 1. Rôle & Responsabilités d'un Client MCP

Un client MCP agit comme le chef d'orchestre entre le modèle d'intelligence artificielle et les serveurs d'outils :

1. **Cycle de vie des connexions** : Lancer les processus serveurs locaux (`stdio`) ou initier les sessions HTTP/SSE distantes.
2. **Découverte dynamique** : Récupérer périodiquement la liste des outils (`tools/list`), ressources (`resources/list`) et prompts disponibles.
3. **Traduction pour le LLM** : Convertir les définitions d'outils MCP au format natif attendu par l'API du modèle (Function Calling Claude, Gemini, OpenAI).
4. **Gestion du consentement** : Présenter à l'utilisateur un dialogue d'approbation avant tout appel d'action sensible.
5. **Gestion de l'historique et des retours** : Réinjecter les sorties des outils dans le flux conversationnel du LLM.

---

## 2. Exemple de Client Minimal en Python

```python
import asyncio
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

async def run_client():
    # Définition des paramètres de lancement du serveur local
    server_params = StdioServerParameters(
        command="python",
        args=["./server.py"],
        env=None
    )

    # Établissement de la connexion stdio
    async with stdio_client(server_params) as (read_stream, write_stream):
        async with ClientSession(read_stream, write_stream) as session:
            # 1. Handshake d'initialisation
            await session.initialize()
            print("Connexion au serveur MCP établie avec succès.")

            # 2. Découverte des outils disponibles
            tools_response = await session.list_tools()
            print(f"Outils découverts ({len(tools_response.tools)}) :")
            for tool in tools_response.tools:
                print(f" - {tool.name}: {tool.description}")

            # 3. Appel d'un outil
            result = await session.call_tool(
                name="produits_filtrer",
                arguments={"category": "tech", "max_price": 50.0}
            )
            print("Résultat de l'outil :", result.content)

if __name__ == "__main__":
    asyncio.run(run_client())
```

---

## 3. Synergie entre MCP et Agent Skills

Les **Agent Skills** et le **Model Context Protocol** sont deux mécanismes complémentaires dans les architectures agentiques modernes :

| Dimension | Model Context Protocol (MCP) | Agent Skills |
| :--- | :--- | :--- |
| **Nature** | Protocole d'échange de données & d'appels de fonctions (USB-C de l'IA). | Méthodologies, workflows multi-étapes et raisonnements guidés. |
| **Objectif** | Fournir les bras et les yeux : exécuter des actions, lire des fichiers/bases. | Fournir le cerveau opérationnel : savoir dans quel ordre agir et comment décider. |
| **Exemple** | L'outil `git_create_branch` ou `jira_create_issue`. | Le skill `release-management` qui sait quand créer une branche, exécuter les tests et publier. |

### Le Pattern "Skill + MCP Tools" :
Quand un agent dispose à la fois d'un Skill et de serveurs MCP :
1. Le **Skill** fournit la procédure pas-à-pas (ex: "Phase 1 : Audit, Phase 2 : Correctif, Phase 3 : Validation").
2. Les **serveurs MCP** fournissent les outils concrets pour exécuter chaque phase de manière fiable.
3. L'agent ne devine plus les commandes terminales ou les formats d'API : il utilise les outils typés exposés par MCP.

---

## 4. Bonnes Pratiques pour le Développement Client

- **Timeouts & Annulations** : Toujours associer un délai maximal d'attente (timeout, recommandé 30 à 60s) à chaque appel `tools/call`. Si le serveur se fige, le client doit pouvoir récupérer la main proprement.
- **Résilience et Reconnexion** : Pour les serveurs distants en SSE, implémenter une logique de reconnexion automatique avec backoff exponentiel.
- **Gestion des gros volumes de données** : Si un outil renvoie plusieurs mégaoctets de texte, tronquer ou résumer la sortie avant de l'envoyer au LLM pour éviter le dépassement de quota ou l'explosion des coûts.

