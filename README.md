# Agent Skills

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

Mes skills pour les agents de code comme Claude Code. Un skill est un dossier d'instructions que l'agent charge quand une tâche s'y prête.

> **In English:** a collection of my skills for coding agents such as Claude Code. Each folder in `skills/` is a standalone skill. MIT licensed unless a skill says otherwise.

## Skills disponibles

Les premiers skills arrivent bientôt.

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

[MIT](LICENSE), sauf mention contraire dans le dossier d'un skill.
