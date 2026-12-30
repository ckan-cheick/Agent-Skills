"""
Exemple de Client MCP minimal en Python
Connexion stdio à un serveur et exécution d'un outil
"""

import asyncio
import sys
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

async def main():
    # Configuration du serveur cible à lancer
    server_cmd = sys.argv[1] if len(sys.argv) > 1 else "python"
    server_args = sys.argv[2:] if len(sys.argv) > 2 else ["../python-fastmcp/server.py"]

    print(f"Lancement du serveur : {server_cmd} {' '.join(server_args)}")

    server_params = StdioServerParameters(
        command=server_cmd,
        args=server_args,
        env=None
    )

    async with stdio_client(server_params) as (read_stream, write_stream):
        async with ClientSession(read_stream, write_stream) as session:
            # 1. Initialisation
            init_result = await session.initialize()
            print(f"Connecté avec succès ! Protocole: {init_result.protocolVersion}")

            # 2. Découverte des outils
            tools = await session.list_tools()
            print(f"\nOutils disponibles ({len(tools.tools)}) :")
            for t in tools.tools:
                print(f" - [{t.name}] : {t.description}")

            # 3. Appel d'un outil si présent
            if any(t.name == "calculer_statistiques" for t in tools.tools):
                print("\nAppel de l'outil 'calculer_statistiques' avec [10, 25, 40, 5]...")
                res = await session.call_tool(
                    name="calculer_statistiques",
                    arguments={"numbers": [10.0, 25.0, 40.0, 5.0]}
                )
                print("Résultat :", res.content)

if __name__ == "__main__":
    asyncio.run(main())

