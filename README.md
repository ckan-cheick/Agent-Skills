# Agent Skills

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

Mes skills pour les agents de code comme Claude Code. Un skill est un dossier d'instructions que l'agent charge quand une tâche s'y prête.

> **In English:** a collection of my skills for coding agents such as Claude Code. Each folder in `skills/` is a standalone skill. MIT licensed unless a skill says otherwise.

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

Copiez le dossier du skill voulu dans le dossier des skills de Claude Code :

- pour tous vos projets : `~/.claude/skills/`
- pour un seul projet : `.claude/skills/`, à la racine du projet

```bash
git clone https://github.com/ckan-cheick/Agent-Skills.git
mkdir -p ~/.claude/skills
cp -r Agent-Skills/skills/<nom-du-skill> ~/.claude/skills/
```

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
