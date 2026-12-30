import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Initialisation moderne avec McpServer
const server = new McpServer({
  name: "ts-demo-mcp-server",
  version: "1.0.0",
});

// 1. Enregistrement d'un outil avec registerTool, typage Zod et Tool Hints
server.registerTool(
  "text_transform",
  {
    title: "Transformation de texte",
    description: "Applique une transformation typographique sur un texte (majuscules, minuscules, inversion).",
    inputSchema: {
      message: z.string().describe("Message texte à transformer"),
      transform: z
        .enum(["uppercase", "lowercase", "reverse", "none"])
        .default("none")
        .describe("Type de transformation à appliquer"),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  async ({ message, transform }) => {
    let output = message;
    if (transform === "uppercase") output = message.toUpperCase();
    if (transform === "lowercase") output = message.toLowerCase();
    if (transform === "reverse") output = message.split("").reverse().join("");

    return {
      content: [
        {
          type: "text",
          text: output,
        },
      ],
      structuredContent: {
        original: message,
        result: output,
        transform,
      },
    };
  }
);

// 2. Enregistrement d'une ressource dynamique avec registerResource
server.registerResource(
  "server_health",
  "status://server/health",
  {
    title: "Santé du Serveur",
    description: "Indicateurs d'état et mémoire du serveur",
    mimeType: "application/json",
  },
  async (uri) => {
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify({
            status: "healthy",
            uptime_seconds: process.uptime(),
            memory: process.memoryUsage(),
            timestamp: new Date().toISOString(),
          }),
        },
      ],
    };
  }
);

// 3. Démarrage sur le transport stdio
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Serveur MCP TypeScript moderne démarré avec succès sur stdio.");
}

main().catch((err) => {
  console.error("Erreur critique serveur :", err);
  process.exit(1);
});
