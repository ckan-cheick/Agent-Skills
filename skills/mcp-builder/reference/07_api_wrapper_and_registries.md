# Pattern API Wrapper et Publication sur les Registres MCP

Ce document détaille comment convertir efficacement une API tierce (REST, GraphQL, SDK cloud) en serveur MCP haute performance, et comment distribuer ce serveur auprès de la communauté.

---

## 1. Le Pattern "API Wrapper"

Le rôle d'un serveur MCP n'est pas de reproduire 100% d'une API brute, mais d'offrir des primitives claires, typées et robustes exploitables par les LLM.

### Principes Clés de Conception
1. **Outils Atomiques vs Outils Composés (Workflows) :**
   - Privilégier d'abord des outils atomiques avec une couverture exhaustive des endpoints clés (`{service}_{action}_{resource}`).
   - Proposer ensuite des outils de workflow à plus haut niveau (ex: `github_create_and_assign_pr`) si la composition manuelle par l'agent consomme trop d'étapes.
2. **Budgétisation des Tokens & Découpage :**
   - Ne jamais renvoyer des payloads JSON bruts non filtrés de plusieurs mégaoctets.
   - Extraire uniquement les champs pertinents pour le modèle (ex: `id`, `name`, `status`, `summary`).
   - Mettre en place un paramètre `limit` par défaut (ex: 20 à 50 éléments) avec pagination par curseur ou offset (`has_more`, `next_offset`, `total_count`).
3. **Format Double de Réponse (Dual-Format) :**
   - Supporter un paramètre optionnel `response_format: "json" | "markdown"`.
   - `json` : Idéal pour l'extraction de variables et les traitements programmatiques.
   - `markdown` : Idéal pour la lisibilité directe par le modèle de langage dans sa fenêtre de contexte.
4. **Annotations Sémantiques d'Outils (Hints) :**
   Indiquer explicitement au client la nature de l'opération :
   - `readOnlyHint: true` : L'outil ne modifie aucun état externe (sécuritaire pour exécution automatique).
   - `destructiveHint: true` : L'outil supprime ou modifie irréversiblement une ressource.
   - `idempotentHint: true` : Appeler l'outil plusieurs fois avec les mêmes arguments produit le même résultat.
   - `openWorldHint: true` : L'outil interagit avec des ressources externes non confinées (web, API publique).

---

## 2. Exemple Complet : Wrapper API REST avec Retry & Rate-Limiting

### En TypeScript (Modern SDK v2 + Zod + Fetch/Axios)
```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const API_BASE_URL = process.env.API_BASE_URL || "https://api.example.com/v1";
const API_TOKEN = process.env.API_TOKEN;

if (!API_TOKEN) {
  console.error("Erreur critique : La variable d'environnement API_TOKEN est requise.");
  process.exit(1);
}

// Client HTTP avec Retry exponentiel
async function apiFetch(endpoint: string, options: RequestInit = {}, retries = 3): Promise<any> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    "Authorization": `Bearer ${API_TOKEN}`,
    "Content-Type": "application/json",
    ...options.headers,
  };

  try {
    const res = await fetch(url, { ...options, headers });
    if (res.status === 429 && retries > 0) {
      const retryAfter = parseInt(res.headers.get("Retry-After") || "2", 10);
      await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
      return apiFetch(endpoint, options, retries - 1);
    }
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`API Error [${res.status}]: ${errorText}`);
    }
    return await res.json();
  } catch (error: any) {
    if (retries > 0) {
      await new Promise((r) => setTimeout(r, 1000));
      return apiFetch(endpoint, options, retries - 1);
    }
    throw error;
  }
}

const server = new McpServer({
  name: "example-service-wrapper",
  version: "1.0.0",
});

// Enregistrement de l'outil avec McpServer moderne
server.registerTool(
  "service_list_items",
  {
    title: "Lister les éléments",
    description: "Récupère les éléments filtrés avec support de pagination et formatage adapté.",
    inputSchema: {
      category: z.string().optional().describe("Catégorie de filtrage"),
      limit: z.number().int().min(1).max(100).default(20).describe("Nombre maximal d'éléments"),
      offset: z.number().int().min(0).default(0).describe("Décalage pour pagination"),
      format: z.enum(["json", "markdown"]).default("markdown").describe("Format de restitution"),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  async ({ category, limit, offset, format }) => {
    try {
      const query = new URLSearchParams({ limit: String(limit), offset: String(offset) });
      if (category) query.append("category", category);

      const data = await apiFetch(`/items?${query.toString()}`);
      const items = data.items || [];

      if (format === "json") {
        return {
          content: [{ type: "text", text: JSON.stringify({ items, total: data.total, has_more: offset + items.length < data.total }, null, 2) }],
          structuredContent: { items, total: data.total },
        };
      }

      // Formatage Markdown lisible
      const mdRows = items.map((i: any) => `- **${i.name}** (ID: \`${i.id}\`): ${i.summary || "Aucune description"}`).join("\n");
      const text = `### Éléments (${items.length}/${data.total})\n${mdRows || "_Aucun élément trouvé._"}`;

      return {
        content: [{ type: "text", text }],
      };
    } catch (err: any) {
      return {
        isError: true,
        content: [{ type: "text", text: `Échec lors de l'appel API: ${err.message}. Suggestion: Vérifiez vos droits d'accès ou les filtres saisis.` }],
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
```

---

## 3. Publication et Distribution sur les Registres MCP

Une fois votre serveur développé et validé (via `launch-inspector.ps1` et le banc d'évaluation `06_evaluation_benchmarking.md`), vous pouvez le distribuer :

### 1. Registre Officiel MCP & Smithery
- **Smithery (`smithery.ai`) :**
  - Plateforme de packaging et d'installation en 1 clic pour serveurs MCP.
  - Déclarer un fichier `smithery.yaml` à la racine :
    ```yaml
    startCommand:
      type: stdio
      config:
        command: npx
        args: ["-y", "@myorg/my-mcp-server"]
    ```
- **Glama (`glama.ai/mcp/servers`) :**
  - Annuaire communautaire des serveurs MCP open-source. Référencez votre dépôt GitHub en ajoutant le topic `mcp-server`.

### 2. Publication NPM / PyPI
- **NPM (TypeScript) :**
  - Ajouter un point d'entrée exécutable dans `package.json` :
    ```json
    {
      "name": "@myorg/my-mcp-server",
      "version": "1.0.0",
      "bin": {
        "my-mcp-server": "./dist/index.js"
      },
      "files": ["dist"],
      "scripts": {
        "build": "tsc"
      }
    }
    ```
  - Permet aux utilisateurs d'exécuter directement : `npx -y @myorg/my-mcp-server`.

- **PyPI (Python FastMCP) :**
  - Utiliser `uv` ou `hatchling` dans `pyproject.toml` :
    ```toml
    [project.scripts]
    my-mcp-server = "my_module.server:main"
    ```
  - Permet l'exécution immédiate via `uvx my-mcp-server`.

### 3. Conteneurisation Docker
Exposez votre serveur en local ou distant via une image standardisée :
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY dist/ ./dist/
CMD ["node", "dist/index.js"]
```
