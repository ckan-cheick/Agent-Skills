"""
Exemple de serveur MCP autonome avec FastMCP (Python)
Spécification officielle 2026-07-28
"""

import sys
from typing import List, Optional
from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field

# Création du serveur MCP
mcp = FastMCP(
    name="fastmcp-demo-server",
    instructions="Serveur MCP de référence exposant des outils mathématiques et de recherche"
)

# Modèle de validation Pydantic
class SearchRequest(BaseModel):
    query: str = Field(description="Terme ou mot-clé à rechercher")
    limit: Optional[int] = Field(default=5, ge=1, le=20, description="Nombre max de résultats (1-20)")

# 1. OUTILS (TOOLS)
@mcp.tool(
    name="calculer_statistiques",
    description="Calcule la somme, la moyenne, le minimum et le maximum d'une série de nombres"
)
def calculate_stats(numbers: List[float]) -> dict:
    if not numbers:
        return {"error": "La liste fournie est vide. Veuillez fournir au moins un nombre."}
    
    return {
        "count": len(numbers),
        "sum": sum(numbers),
        "mean": sum(numbers) / len(numbers),
        "min": min(numbers),
        "max": max(numbers)
    }

@mcp.tool(
    name="rechercher_articles",
    description="Simule la recherche d'articles dans un catalogue métier avec filtre"
)
def search_articles(query: str, limit: int = 5) -> List[dict]:
    # Simulation d'une base de données locale
    mock_db = [
        {"id": 1, "titre": "Introduction au Model Context Protocol", "tags": ["mcp", "ai", "standard"]},
        {"id": 2, "titre": "Guide de Sécurité pour Serveurs MCP", "tags": ["mcp", "securite", "auth"]},
        {"id": 3, "titre": "Optimisation des Agents Autonomes", "tags": ["agent", "llm", "performance"]},
        {"id": 4, "titre": "Déboguer avec MCP Inspector", "tags": ["mcp", "debug", "inspector"]},
    ]
    
    q = query.lower()
    matches = [
        art for art in mock_db
        if q in art["titre"].lower() or any(q in t.lower() for t in art["tags"])
    ]
    return matches[:limit]

# 2. RESSOURCES (RESOURCES)
@mcp.resource("system://info")
def get_system_info() -> str:
    """Retourne des métadonnées d'exécution du serveur."""
    return f'{{"runtime": "Python {sys.version.split()[0]}", "mcp_spec": "2026-07-28"}}'

# 3. PROMPTS
@mcp.prompt("analyser_metriques")
def prompt_analyze_metrics(module: str = "general") -> str:
    """Génère un prompt pour demander l'analyse de métriques de performance."""
    return f"Effectue un audit complet des métriques pour le module '{module}'. Détecte les anomalies et propose 3 axes d'optimisation."

if __name__ == "__main__":
    # Note: En mode stdio, aucune écriture non JSON-RPC ne doit aller sur stdout.
    # Les logs doivent obligatoirement être dirigés vers stderr.
    sys.stderr.write("Serveur FastMCP démarré sur stdio...\n")
    mcp.run()

