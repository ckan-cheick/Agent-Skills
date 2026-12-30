# Guide de Développement de Serveurs MCP Polyglottes

Ce guide couvre le développement de serveurs conformes au **Model Context Protocol (MCP)** en **Python (FastMCP)**, **TypeScript (Modern SDK v2)**, **C# / .NET**, **Go** et **Rust**.

---

## 1. Principes et Bonnes Pratiques Communes

### Convention de Nommage
- **Nom du Serveur** : `{service}_mcp` en Python (ex: `postgres_mcp`), `{service}-mcp-server` en TypeScript / C#.
- **Nom des Outils** : Préfixe de service obligatoire en snake_case : `{service}_{action}_{resource}` (ex: `github_create_issue`, `slack_send_message`). Évite les collisions avec d'autres serveurs connectés au même client.

### Annotations Sémantiques d'Outils (Tool Hints)
Renseigner systématiquement ces métadonnées pour sécuriser et orienter l'agent autonome :
- `readOnlyHint`: `true` si l'outil n'a aucun effet de bord (lecture seule).
- `destructiveHint`: `true` si l'outil supprime, modifie irréversiblement ou détruit des données.
- `idempotentHint`: `true` si exécuter l'outil plusieurs fois avec les mêmes arguments produit le même effet.
- `openWorldHint`: `true` si l'outil interagit avec des environnements externes non confinés (web public, tiers).

### Formats de Réponse et Pagination
- **Format double** : Supporter `format: "json" | "markdown"`. `json` pour les automates et extraction structurée (`structuredContent`), `markdown` pour la clarté dans la fenêtre de contexte de l'IA.
- **Pagination standardisée** : Prévoir `limit` (défaut 20-50, max 100), `offset` ou curseur `next_token`, et renvoyer `has_more` et `total_count`.

---

## 2. Implémentation en Python avec FastMCP

Le framework de haut niveau **FastMCP** simplifie radicalement le code via des décorateurs et l'inférence automatique de schéma à partir des signatures de fonctions et modèles **Pydantic**.

### Installation :
```bash
# FastMCP fait partie de la version 1 du SDK (renommé MCPServer en version 2)
pip install "mcp<2" pydantic
# ou via uv :
uv add "mcp<2" pydantic
```

### Exemple de Serveur Python FastMCP :
```python
from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field
from typing import Optional, List, Literal

mcp = FastMCP("catalogue_mcp")

# Modèle Pydantic pour validation stricte
class ProductFilter(BaseModel):
    category: str = Field(..., description="Catégorie de produit (tech, papeterie, etc.)")
    max_price: Optional[float] = Field(default=None, description="Prix maximum autorisé en euros")
    format: Literal["json", "markdown"] = Field(default="markdown", description="Format de restitution")

# 1. Exposition d'un Outil avec Annotations
@mcp.tool(
    name="catalogue_filtrer_produits",
    description="Recherche et filtre les produits du catalogue selon des critères stricts.",
    annotations={
        "readOnlyHint": True,
        "idempotentHint": True
    }
)
def filter_products(category: str, max_price: Optional[float] = None, format: str = "markdown") -> str:
    catalogue = [
        {"id": 1, "nom": "Clavier mécanique", "category": "tech", "prix": 89.99},
        {"id": 2, "nom": "Souris sans fil", "category": "tech", "prix": 45.00},
        {"id": 3, "nom": "Carnet de notes", "category": "papeterie", "prix": 12.50},
    ]
    
    resultats = [p for p in catalogue if p["category"].lower() == category.lower()]
    if max_price is not None:
        resultats = [p for p in resultats if p["prix"] <= max_price]
        
    if format == "json":
        import json
        return json.dumps(resultats, ensure_ascii=False)
        
    lignes = [f"- **{p['nom']}** ({p['prix']} €)" for p in resultats]
    return f"### Produits trouvés ({len(resultats)})\n" + ("\n".join(lignes) if lignes else "_Aucun produit trouvé._")

# 2. Exposition d'une Ressource (Resource)
@mcp.resource("config://app/settings")
def get_system_config() -> str:
    """Fournit la configuration système courante en lecture seule."""
    return '{"version": "1.0.0", "env": "production", "maintenance": false}'

# 3. Exposition d'un Prompt réutilisable
@mcp.prompt("generer_rapport_ventes")
def sales_report_prompt(periode: str = "mensuel") -> str:
    """Génère un template de prompt pour demander une analyse de ventes."""
    return f"Génère une analyse détaillée des ventes pour la période : {periode}. Inclus les métriques clés et recommandations."

# Démarrage stdio par défaut
if __name__ == "__main__":
    mcp.run()
```

---

## 3. Implémentation en TypeScript / Node.js (Modern SDK v2 avec `McpServer`)

> [!IMPORTANT]
> **API Moderne Uniquement :**
> - **À utiliser :** `McpServer`, `server.registerTool()`, `server.registerResource()`, `server.registerPrompt()` avec schémas Zod directs.
> - **Obsolète / À éviter :** Ne plus utiliser `server.setRequestHandler(ListToolsRequestSchema, ...)` ni la duplication manuelle des schémas JSON Schema.

### Installation :
```bash
npm install @modelcontextprotocol/sdk zod
npm install --save-dev typescript @types/node
```

### Exemple TypeScript Moderne (`src/index.ts`) :
```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "utility-mcp-server",
  version: "1.0.0",
});

// Enregistrement d'un outil avec registerTool et inférence Zod
server.registerTool(
  "utility_math_calculate",
  {
    title: "Calculateur Mathématique",
    description: "Effectue une opération arithmétique de base entre deux nombres.",
    inputSchema: {
      a: z.number().describe("Premier opérande"),
      b: z.number().describe("Second opérande"),
      operation: z.enum(["add", "subtract", "multiply", "divide"]).describe("Opération mathématique"),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  async ({ a, b, operation }) => {
    let result: number;
    switch (operation) {
      case "add": result = a + b; break;
      case "subtract": result = a - b; break;
      case "multiply": result = a * b; break;
      case "divide":
        if (b === 0) {
          return {
            isError: true,
            content: [{ type: "text", text: "Division par zéro impossible." }],
          };
        }
        result = a / b;
        break;
    }

    return {
      content: [{ type: "text", text: `Résultat de l'opération: ${result}` }],
      structuredContent: { result, operation, a, b },
    };
  }
);

// Démarrage sur stdio
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Serveur MCP TypeScript moderne connecté sur stdio");
}

main().catch((err) => {
  console.error("Erreur fatale:", err);
  process.exit(1);
});
```

---

## 4. Implémentation en C# / .NET (`Microsoft.Mcp.Core`)

Pour les environnements d'entreprise Microsoft et les intégrations Azure :

```csharp
using Microsoft.Mcp.Core;
using System.ComponentModel;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddMcpServer(options => {
    options.ServerInfo = new Implementation { Name = "enterprise-dotnet-mcp", Version = "1.0.0" };
});

var app = builder.Build();

// Déclaration d'un outil typé avec attributs
app.MapMcpTool("system_get_status",
    [Description("Renvoie le statut des services internes et la santé du système")]
    async ([Description("Filtrer par nom de service")] string? serviceName) =>
    {
        return new {
            Status = "Healthy",
            Timestamp = DateTime.UtcNow,
            Target = serviceName ?? "All"
        };
    })
    .WithAnnotations(new ToolAnnotations { ReadOnlyHint = true, IdempotentHint = true });

await app.RunAsync();
```

---

## 5. Patterns Go (`mcp-go`) & Rust (`rmcp`)

### Go (`github.com/mark3labs/mcp-go`) :
- Idéal pour les daemons d'arrière-plan, la faible empreinte mémoire (<15 Mo de RAM) et le binaire statique unique sans runtime externe (Node ou Python).
- Prise en charge native de `stdio` et `Streamable HTTP`.

### Rust (`rmcp` avec Tokio) :
- Typage strict via `serde` et `serde_json`.
- Zéro garbage collection, sécurité mémoire absolue et latence sous la milliseconde pour les pipelines critiques.

---

## 6. Décision "Build vs Buy" : Écosystème Microsoft & Tiers

Avant de coder un serveur personnalisé à partir de zéro, vérifiez si la fonctionnalité n'est pas déjà couverte par un serveur officiel optimisé :

| Service | Serveur Officiel Recommandé | Transport |
|---|---|---|
| **Azure Services (Storage, Cosmos, KeyVault, SQL)** | **Azure MCP Server** (48+ services couverts) | stdio / Docker |
| **Microsoft AI Foundry (Models, Evals, Agents)** | **Foundry MCP** (`https://mcp.ai.azure.com`) | Streamable HTTP |
| **GitHub (Issues, PRs, Repos, Commits)** | **GitHub MCP** (`https://api.githubcopilot.com/mcp`) | Streamable HTTP |
| **Automatisation Navigateur Web** | **Playwright MCP** | stdio |
| **APIs internes métier ou SaaS spécifique** | **Serveur MCP Sur-Mesure (FastMCP / TS)** | stdio / HTTP |

---

## 7. Configuration et Raccordement du Serveur

Pour raccorder ce serveur à un agent en local, le déclarer dans la configuration MCP du client. Beaucoup de clients (Cursor, Antigravity, Claude…) utilisent un fichier JSON avec une clé `mcpServers`. Codex utilise un fichier TOML (`config.toml`), avec les mêmes informations. L'emplacement exact est dans la documentation de chaque client.

```json
{
  "mcpServers": {
    "mon-serveur-python": {
      "command": "python",
      "args": ["C:/chemin/vers/mon_serveur/server.py"],
      "env": {
        "API_TOKEN": "secret-token"
      }
    },
    "mon-serveur-node": {
      "command": "node",
      "args": ["C:/chemin/vers/mon_serveur/dist/index.js"]
    }
  }
}
```
