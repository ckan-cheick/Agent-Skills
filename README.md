# Agent Skills

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

Mes skills pour les agents de code : Cursor, Codex, Antigravity, Claude Code et tous ceux qui prennent en charge le format Agent Skills. Un skill est un dossier d'instructions que l'agent charge quand une tâche s'y prête.

> **In English:** a collection of my skills for any coding agent that supports the Agent Skills format (Cursor, Codex, Antigravity, Claude Code and others). Each folder in `skills/` is a standalone skill. MIT licensed unless a skill says otherwise.

## Skills disponibles

| Skill | À quoi il sert | Licence |
| --- | --- | --- |
| [ai-engineer](skills/ai-engineer) | Concevoir l'architecture d'un système d'IA avant de coder | MIT |
| [product-engineer](skills/product-engineer) | Passer d'une idée à un PRD, en validant le problème d'abord | MIT |
| [web-designer](skills/web-designer) | Concevoir, refondre et auditer des sites et des dashboards | MIT |
| [senior-dev](skills/senior-dev) | Écrire, refactorer et relire du code au niveau senior | Apache 2.0 |
| [mcp-builder](skills/mcp-builder) | Créer, tester et publier des serveurs et clients MCP | Apache 2.0 |
| [secure-project](skills/secure-project) | Auditer et durcir la sécurité d'un projet | Apache 2.0 |
| [hack-me](skills/hack-me) | Tester ses propres applications avant la mise en production | Apache 2.0 |

`secure-project` et `hack-me` s'appuient sur les skills de [mukul975/Anthropic-Cybersecurity-Skills](https://github.com/mukul975/Anthropic-Cybersecurity-Skills), à installer à part. `hack-me` ne doit viser que des systèmes qui vous appartiennent ou que vous êtes autorisé à tester.

## Installation

Ces skills suivent le format ouvert [Agent Skills](https://agentskills.io) : ils marchent avec Cursor, Codex, Antigravity, Claude Code et les autres agents qui lisent les fichiers `SKILL.md`.

### Avec une commande

Il faut [Node.js](https://nodejs.org). L'outil [`skills`](https://github.com/vercel-labs/skills) demande quels skills installer et pour quels agents :

```bash
npx skills add ckan-cheick/Agent-Skills
```

Pour installer un seul skill :

```bash
npx skills add ckan-cheick/Agent-Skills --skill web-designer
```

### À la main

Copiez le dossier du skill voulu, par exemple `skills/web-designer`, à l'endroit que lit votre agent :

| Agent | Pour un projet | Pour tous vos projets |
| --- | --- | --- |
| Cursor, Codex, Antigravity, Gemini CLI, GitHub Copilot, Windsurf, OpenCode… | `.agents/skills/` | `~/.agents/skills/` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |

Votre agent n'est pas dans la liste ? Voyez les [agents pris en charge](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

## Organisation

```text
skills/
└── nom-du-skill/
    ├── SKILL.md      instructions, avec le nom et la description en en-tête
    ├── reference/    documentation détaillée (facultatif)
    ├── examples/     exemples (facultatif)
    └── scripts/      scripts (facultatif)
```

## Licence

[MIT](LICENSE), sauf pour les skills qui ont leur propre fichier `LICENSE` (Apache 2.0). Les fichiers `NOTICE` indiquent ce qui vient d'autres projets.
