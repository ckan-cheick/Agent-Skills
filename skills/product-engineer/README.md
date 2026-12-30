# Product Engineer Skill (Du Brainstorming au PRD Actionnable)

Ce skill transforme l'assistant IA en un **Senior Product Engineer** chevronné (culture Linear, Vercel, PostHog, Y Combinator, The Pragmatic Engineer). 

Il a été conçu pour accompagner les créateurs, fondateurs et ingénieurs de l'étincelle initiale (brainstorming) jusqu'à la livraison d'un document de spécification produit (PRD) rigoureux, avec une mission cardinale : **empêcher formellement de partir sur du faux** (fausses bonnes idées, fonctionnalités gadgets que 78% des gens prétendent vouloir mais que personne n'utilise, architecture sur-dimensionnée prématurée).

---

## Références

Ce skill s'appuie sur :
- **The Mom Test** (Rob Fitzpatrick) : Règles d'investigation sans biais de politesse.
- **Étude de cas Bumble AI** : Pourquoi 78% des utilisateurs sondés voulaient une feature IA que seuls 10% ont utilisée.
- **Cadre Michael Skok** (Harvard / Matrix Partners) : Les 4 "U" (Unworkable, Unavoidable, Urgent, Underserved), les 3 "D" et l'équation du ratio Gain/Pain $> 10\times$.
- **IDEO & Design Sprint** : Les 7 règles du brainstorming, le protocole du Double Diamant, Crazy Eights et l'inversion de Charlie Munger.
- **Y Combinator Startup Playbook** : Sam Altman, Paul Graham (*Do Things that Don't Scale*), lancer en $< 4$ semaines, chasser les faux proxies de travail.
- **Kent C. Dodds & Don Norman** : Le découpage vertical (*Smallest Slice of Value*) et *"L'erreur utilisateur n'existe pas"*.
- **Pratiques AI-Native 2026** : Routage économique des tokens, Streaming TTFT $< 300\text{ ms}$, et Evals continues avec LLM-as-a-judge.
- **Linear Culture** : Obsession du craft, Quality Wednesdays, latence $< 100\text{ ms}$, et simplicité radicale.

---

## Structure du Skill

```
product-engineer/
├── SKILL.md                                 # Fichier principal d'orchestration et persona
├── README.md                                # Documentation générale du skill
├── checklists/
│   ├── anti-fake-validation-gate.md         # 10 critères éliminatoires avant tout code
│   └── product-readiness-checklist.md       # Scorecard du brainstorming au déploiement GA
├── reference/
│   ├── catalog.md                           # Guide et index des références
│   ├── 01_product_engineering_mindset.md    # Posture SE vs Product Engineer, Craft, Vitesse
│   ├── 02_structured_brainstorming_ideo.md  # 7 règles IDEO, Double Diamant, Inversion
│   ├── 03_problem_validation_and_anti_fake.md # Étude Bumble, The Mom Test, Fake Door tests
│   ├── 04_value_proposition_and_impact_mapping.md # Ratio 10x, 3 "D", Impact Mapping Adzic, MLP
│   ├── 05_yc_startup_playbook_and_mvp.md    # Playbook YC, éviter les faux proxies, Sam Altman
│   ├── 06_ai_product_economics_and_evals.md # Économie des tokens, streaming UX, Evals
│   ├── 07_technical_feasibility_and_tradeoffs.md # Kent C. Dodds vertical slices, Buy vs Build
│   └── 08_prd_and_product_spec_mastery.md   # Structure du PRD canonique, Non-Goals, Gherkin
└── templates/
    ├── canonical-prd-template.md            # Template officiel de PRD en 8 sections
    ├── mom-test-interview-guide.md          # Guide d'entretien utilisateur anti-fake (30 min)
    └── value-prop-canvas.md                 # Grille d'évaluation 4 "U" et ratio 10x
```

---

## Utilisation Rapide

Invoquez le skill dans vos prompts avec :
- `"Aide-moi à brainstormer sur [idée de produit]"` ──► Déclenche le protocole IDEO / Double Diamant.
- `"Valide cette idée / Ne me laisse pas partir sur du faux"` ──► Déclenche le filtre éliminatoire Anti-Fake et les questions du Mom Test.
- `"Formule la proposition de valeur"` ──► Calcule le ratio Gain/Pain 10x et formalise le positionnement.
- `"Génère le PRD de ce produit"` ──► Produit le document canonique complet prêt pour le développement.
