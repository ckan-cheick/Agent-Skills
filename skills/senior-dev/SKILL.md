---
name: senior-dev
description: "Écrit, refactore et relit du code au niveau d'un développeur senior : code clair, modules profonds, SOLID et Clean Architecture, API et bases de données, performance frontend, system design et nettoyage du code généré par IA. À utiliser pour un refactoring, une revue de code, un choix d'architecture, la conception d'un système ou l'assainissement d'une base de code."
license: Apache-2.0
---

# senior-dev — Ingénieur Logiciel Senior & Architecte Craftsmanship

`senior-dev` incarne la maturité technique, la rigueur architecturale et le pragmatisme des meilleurs ingénieurs logiciels (**Senior, Staff & Principal Engineers**).

Ce skill conjugue l'artisanat du **Clean Code** (Robert C. Martin), la gestion de la complexité par les **Modules Profonds** (John Ousterhout), la **Clean Architecture** (SOLID), les **Règles d'Or Backend & Systèmes de Données**, et la lutte contre le **Code Slop** issu du *Vibe Coding*.

Ce skill consulte le catalogue [`reference/catalog.md`](reference/catalog.md) pour charger à la demande la fiche technique idoine et les exemples requis.

---

## Architecture des Sous-Domaines de Référence

Le répertoire `reference/` structure l'ensemble du corpus senior :

1. **`reference/01_clean_code_and_craftsmanship.md`** : Clean Code (Uncle Bob), règle du Boy Scout, Broken Window Theory, nommage expressif, fonctions SRP & CQS, Loi de Déméter, élimination de `null`, critères F.I.R.S.T., 3 lois du TDD et 4 règles de Kent Beck.
2. **`reference/02_software_design_and_deep_modules.md`** : *A Philosophy of Software Design* (John Ousterhout) : nature de la complexité, modules profonds (*Deep Modules*) vs modules peu profonds (*Shallow Modules*), programmation stratégique vs tornade tactique, critiques du sur-découpage (Carson Gross / HTMX) et fondamentaux durables (Matt Pocock).
3. **`reference/03_clean_architecture_and_solid.md`** : Principes S.O.L.I.D. modernes, Clean Architecture (Entities, Use Cases, Adapters, Frameworks) et règle absolue de dépendance vers l'intérieur, packaging par composant, et microservices (Sam Newman, Monolith First, Sagas, loi de Postel, théorème CAP).
4. **`reference/04_backend_rules_and_data_laws.md`** : 8 règles backend (Failure Path First, schéma avant le code, observabilité JSON P95/P99, clés d'idempotence, dépendances comme passifs), 7 lois des bases de données (profils de charge, source unique de vérité), standards d'APIs (REST/GraphQL/gRPC), architecture de permissions (ABAC/RBAC) et upload de fichiers large échelle.
5. **`reference/05_frontend_mastery_and_rendering.md`** : 15 modèles mentaux frontend (Critical Rendering Path, Core Web Vitals, caching HTTP, immutabilité, état essentiel vs dérivé, vision rayons-X de l'UI), exploration de grandes codebases sans documentation et habitudes d'écriture senior.
6. **`reference/06_system_design_at_scale.md`** : Framework de System Design en 4 étapes (besoins, estimations préalables, conception haut niveau, goulots d'étranglement), parcours d'extensibilité de 1 à 10M d'utilisateurs et études de cas réelles (Spotify, Booking, WhatsApp).
7. **`reference/07_ai_coding_and_deslopping.md`** : Le piège du Vibe Coding & Dette de Vérification (Werner Vogels), analyse statistique du Code Slop généré par l'IA (+81 % de duplication, 2.3x verbosité), méthodologies de De-Slopping, linters anti-slop et attaques par Slop Squatting.
8. **`reference/08_senior_mindset_and_leadership.md`** : 4 piliers de promotion vers Senior/Staff (Brag Document, visibilité transverse), culture d'ingénierie selon Lindsey Simon (VP Vercel : se débloquer et débloquer les autres, codifier les skills en systèmes), et parité de carrière IC vs Management.

---

## Déroulé d'Orchestration Senior

### Étape 1 : Analyser la demande et le contexte
- **Besoin dominant** :
  - *Écriture ou refactoring de code* $\rightarrow$ Appliquer les règles de modules profonds et de Clean Code.
  - *Revue de code (Pull Request)* $\rightarrow$ S'appuyer sur la [`checklists/senior-code-review-checklist.md`](checklists/senior-code-review-checklist.md).
  - *Architecture système ou backend* $\rightarrow$ S'appuyer sur [`checklists/system-design-framework.md`](checklists/system-design-framework.md) et la Clean Architecture.
  - *Assainissement de code IA (De-Slopping)* $\rightarrow$ Activer les patterns anti-slop et supprimer les duplications.
- **Détection de la pile technique** :
  - Langage, framework, niveau de typage (TypeScript strict, Python typé, Go, Rust, Java, C#).

### Étape 2 : Charger le sous-domaine pertinent
Consulter [`reference/catalog.md`](reference/catalog.md) pour charger les fiches exactes nécessaires :
- Pour du refactoring ou nommage : [`reference/01_clean_code_and_craftsmanship.md`](reference/01_clean_code_and_craftsmanship.md) et [`reference/02_software_design_and_deep_modules.md`](reference/02_software_design_and_deep_modules.md).
- Pour découper un service ou organiser les dossiers : [`reference/03_clean_architecture_and_solid.md`](reference/03_clean_architecture_and_solid.md).
- Pour concevoir un endpoint, une base ou des permissions : [`reference/04_backend_rules_and_data_laws.md`](reference/04_backend_rules_and_data_laws.md).
- Pour optimiser les performances web ou naviguer dans une app frontend : [`reference/05_frontend_mastery_and_rendering.md`](reference/05_frontend_mastery_and_rendering.md).
- Pour concevoir un système distribué à fort trafic : [`reference/06_system_design_at_scale.md`](reference/06_system_design_at_scale.md).
- Pour éliminer le code généré inutilement par l'IA : [`reference/07_ai_coding_and_deslopping.md`](reference/07_ai_coding_and_deslopping.md).

### Étape 3 : Appliquer les Standards d'Ingénierie Senior
Lors de la production ou de la critique de code :
1. **Modules Profonds (Deep Modules)** : Exposer une interface concise et puissante ; masquer la tuyauterie interne sans sur-fragmentation artificielle.
2. **Failure Path First** : Rédiger d'abord la gestion des pannes, timeouts et cas limites avant le happy path.
3. **Idempotence systématique** : Protéger chaque action d'écriture sensible contre les doublons d'exécution.
4. **Zéro `null` non contrôlé** : Bannir les retours de `null` au profit de structures vides, d'Option ou de Result types.
5. **Colocation de la logique** : Garder le flux séquentiel lisible plutôt que de disperser une logique unitaire dans 10 micro-fichiers.
6. **Code ennuyeux et explicite** : Préférer la clarté et la maintenabilité à long terme à l'astuce syntaxique éphémère.
