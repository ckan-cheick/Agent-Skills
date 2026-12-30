# senior-dev — Ingénieur Logiciel Senior & Architecte Craftsmanship

`senior-dev` est un skill d'ingénierie logicielle pour concevoir, implémenter, refactorer, auditer et assainir des bases de code professionnelles pour **Claude Code** et **Google Antigravity**.

---

## Piliers & Capacités Clés

- **Clean Code & Software Craftsmanship (Robert C. Martin / Uncle Bob)** :
  - Règle du Boy Scout et Broken Window Theory.
  - Nommage intentionnel et Ubiquitous Language.
  - Fonctions à responsabilité unique (SRP), zéro effet de bord et Command-Query Separation (CQS).
  - Élimination absolue des retours et passages de `null`.
  - Tests unitaires F.I.R.S.T., 3 lois du TDD et 4 règles de Kent Beck.
- **Conception Logicielle & Modules Profonds (John Ousterhout)** :
  - Maîtrise de la complexité logicielle (*Change Amplification, Cognitive Load, Unknown Unknowns*).
  - Conception de **Modules Profonds (Deep Modules)** à interface minimale masquant une logique riche et robuste.
  - Programmation stratégique (10-20 % de temps investi dans l'architecture) vs tornade tactique.
  - Critiques pragmatiques du Clean Code dogmatique (**Carson Gross / HTMX**) et colocation de la logique.
- **Clean Architecture & Systèmes Distribués (Sam Newman)** :
  - Principes S.O.L.I.D. modernes et Règle Fondamentale de Dépendance (les règles métier ne dépendent de rien).
  - Packaging par composant.
  - Microservices : Règle d'or de l'indépendance, Monolith First, Database per Service et Sagas distribuées.
- **Règles d'Or Backend & Systèmes de Données** :
  - **8 Règles Backend Senior** : Coder le chemin d'échec (*Failure Path*) d'abord, le schéma avant le code, observabilité JSON P95/P99, clés d'idempotence, dépendances comme passifs.
  - **7 Lois des Bases de Données** : Profils de charge (Read-Heavy vs Write-Heavy), source unique de vérité, tests de basculement réels.
  - Standards d'APIs REST, GraphQL et gRPC.
  - Architecture de permissions fines (**ABAC / RBAC**).
- **Frontend Mastery & Grandes Codebases** :
  - 15 modèles mentaux : Critical Rendering Path, Core Web Vitals, HTTP Caching, immutabilité et état essentiel vs dérivé.
  - Méthodologie d'exploration de grands projets (> 100k lignes) sans documentation.
- **Ingénierie IA, Anti-Slop & De-Slopping** :
  - Sortir du piège du *Vibe Coding* et éliminer la *Dette de Vérification* (Werner Vogels, CTO Amazon).
  - Détection du Code Slop généré par l'IA (+81 % de duplication, 2.3x verbosité).
  - Méthodes de De-Slopping et règles de linters strictes.
  - Prévention des attaques par *Slop Squatting* (hallucination de paquets).
- **Posture Senior & Leadership d'Ingénierie** :
  - 4 piliers de progression vers Senior/Staff Engineer (dont le Brag Document).
  - Culture d'ingénierie selon Lindsey Simon (VP Vercel : se débloquer seul et débloquer les autres).

---

## Structure du Skill

```
senior-dev/
├── SKILL.md                                 # Manifeste d'orchestration et routeur principal
├── README.md                                # Ce document
│
├── reference/
│   ├── catalog.md                           # Index indexable par mot-clé (nom | domaine | description)
│   ├── 01_clean_code_and_craftsmanship.md  # Clean code, nommage, fonctions SRP/CQS, TDD, Boy Scout
│   ├── 02_software_design_and_deep_modules.md # Modules Profonds d'Ousterhout, colocation HTMX, Matt Pocock
│   ├── 03_clean_architecture_and_solid.md   # SOLID moderne, Clean Architecture, packaging, microservices
│   ├── 04_backend_rules_and_data_laws.md    # 8 règles backend, 7 lois DB, idempotence, APIs, ABAC/RBAC
│   ├── 05_frontend_mastery_and_rendering.md # 15 modèles mentaux frontend, exploration grande codebase
│   ├── 06_system_design_at_scale.md         # Framework System Design (4 étapes), de 1 à 10M, études de cas
│   ├── 07_ai_coding_and_deslopping.md       # Vibe coding trap, De-slopping, anti-slop rules, sécurité prompts
│   └── 08_senior_mindset_and_leadership.md  # Progression vers Staff, Brag Document, culture Vercel
│
├── checklists/
│   ├── senior-code-review-checklist.md      # Grille en 15 points pour revues de code senior
│   └── system-design-framework.md           # Template structuré de Design Doc
│
└── examples/
    ├── clean-architecture-component/        # Exemple TypeScript OrderService (Deep Module + Clean Archi)
    ├── backend-idempotent-api/              # Endpoint Express/Node idempotent avec Failure Path First
    └── de-slopping-rules/                   # Configuration ESLint / Oxlint anti-slop
```

---

## Exemples d'Utilisation

Déclenchez ce skill naturellement dans Claude Code ou Google Antigravity :

### 1. Refactorer du code avec une approche senior
> *"Refactore cette fonction de paiement pour qu'elle respecte les règles de modules profonds, d'idempotence et de gestion d'échec d'abord"*  
> $\rightarrow$ Active `reference/02_software_design_and_deep_modules.md` et `reference/04_backend_rules_and_data_laws.md`.

### 2. Réaliser une revue de code rigoureuse (Code Review)
> *"Fais une revue de code senior de cette Pull Request selon la checklist en 15 points"*  
> $\rightarrow$ Exécute `checklists/senior-code-review-checklist.md` et identifie les faiblesses architecturales et le code slop.

### 3. Concevoir l'architecture d'un nouveau système (System Design)
> *"Conçois l'architecture d'un service d'upload et de traitement vidéo pouvant supporter 50 000 requêtes par minute"*  
> $\rightarrow$ Active `reference/06_system_design_at_scale.md` et `checklists/system-design-framework.md`.

### 4. Assainir une codebase polluée par du code IA (De-Slopping)
> *"Nettoie et déslopifie ce projet généré par une IA pour supprimer le code mort, les abstractions inutiles et restaurer des interfaces profondes"*  
> $\rightarrow$ Charge `reference/07_ai_coding_and_deslopping.md` et applique les règles de remédiation.

---

## Crédits

Ce skill s'inspire notamment des idées de Robert C. Martin, John Ousterhout, Kent Beck, Sam Newman, Simon Brown, Carson Gross, Matt Pocock, Werner Vogels, Lindsey Simon, Joe Samara, Eric Tech, Donald Dang, Harkirat Singh, Jeremy Straub et Internet of Bugs.
