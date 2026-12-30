# 01. Le Mindset de Product Engineer (Product-Minded Engineer)

> *"Un bon ingénieur logiciel résout des problèmes techniques complexes avec du code élégant. Un Product Engineer résout des problèmes utilisateurs réels avec le moins de code possible, et refuse d'en écrire si le problème n'existe pas."*

---

## 1. Définition : Qu'est-ce qu'un Product Engineer ?

Le rôle de **Product Engineer** (popularisé par des entreprises de pointe comme Linear, Vercel, PostHog, Figma, epilot et théorisé par Gergely Orosz / *The Pragmatic Engineer*) se situe à la confluence exacte du **Software Engineering**, du **Product Management** et du **Product Design**.

```
                ┌─────────────────────────┐
                │   Product Management    │
                │  (Pourquoi & Quoi faire)│
                └────────────┬────────────┘
                             │
                             ▼
         ┌───────────────────┴───────────────────┐
         │          PRODUCT ENGINEER             │
         │   (Arbitrage Valeur x Faisabilité)    │
         └───────────┬───────────────┬───────────┘
                     │               │
                     ▼               ▼
     ┌───────────────────────┐   ┌───────────────────────┐
     │   Product Design/UX   │   │ Software Engineering  │
     │    (Comment interagir)│   │   (Comment construire)│
     └───────────────────────┘   └───────────────────────┘
```

### Comparatif : Software Engineer Traditionnel vs. Product Engineer

| Dimension | Software Engineer Traditionnel | Product Engineer |
| :--- | :--- | :--- |
| **Périmètre d'action** | Exécute des tickets Jira/specs écrits par un PM. | Participe à la définition du problème dès le brainstorming. |
| **Critère de succès** | Qualité du code, couverture de tests, vélocité, respect du ticket. | Impact mesurable sur l'utilisateur, rétention, chiffre d'affaires, résolution de la douleur. |
| **Rapport à l'utilisateur** | Distant, passe par le PM ou les analystes QA. | Direct : assiste aux user interviews, lit les tickets de support, regarde les sessions FullStory/PostHog. |
| **Gestion du scope** | Code exactement ce qui est demandé ("J'ai fait ce qui est écrit"). | Propose des compromis : "Si on retire cette sous-fonctionnalité, on livre en 2 jours au lieu de 3 semaines avec 90% de la valeur". |
| **Philosophie de code** | Architecture parfaite, abstraction prématurée, sur-ingénierie. | Le code est un coût et un passif. La meilleure feature est celle qui résout le problème sans code si possible. |
| **Culture du rendu (Taste)** | Se désintéresse du pixel et du ressenti utilisateur ("C'est le rôle du designer"). | Sens aigu du détail, animations soignées, latence perçue nulle, fierté artisanale (*Craft*). |

---

## 2. Les 6 Piliers Fondamentaux du Product Engineer

### Pilier 1 : La Proximité Radicale avec le Client (*Customer Proximity*)
- Ne jamais coder sur la base de suppositions isolées ou de rumeurs internes.
- Participer au moins 1 heure par semaine à des appels clients, du support technique niveau 2, ou à l'observation d'utilisateurs en situation réelle.
- Lire les logs de défaillance utilisateur et les messages de frustration non sollicités (tickets Zendesk, Discord, Twitter/X, Reddit).

### Pilier 2 : Le Découpage Vertical par Tranche de Valeur (*Smallest Slice of Value*)
*Inspiré par Kent C. Dodds & Gojko Adzic*
- Bannir le travail horizontal par couche géologique (Semaine 1 : BDD, Semaine 2 : API, Semaine 3 : UI, Semaine 4 : Intégration = 0 valeur livrée avant 1 mois).
- Préférer une tranche verticale complète (DB + API + UI rudimentaire) sur un cas d'usage unique et hyper-restreint, livrable et testable en 48 heures.
- Si une feature prend plus de 2 semaines à sortir devant un premier utilisateur, elle est mal découpée.

### Pilier 3 : "Show, Don't Tell" (Le Prototype Interactif comme Outil de Décision)
- Une démo interactive codée en 4 heures avec des données factices vaut 50 pages de spécifications abstraites ou 3 réunions de synchronisation.
- Un Product Engineer crée des spikes et des prototypes cliquables pour faire réagir les utilisateurs et les parties prenantes immédiatement.

### Pilier 4 : Le Goût du Détail et l'Artisanat (*Craft & Taste*)
*Inspiré de la culture produit de Linear & Steve Jobs*
- L'esthétique, la réactivité et la fluidité ne sont pas cosmétiques : elles créent la confiance psychologique et l'adoption virale.
- **Micro-interactions** : États vides (*empty states*) engageants, feedback immédiat (optimistic UI), transitions fluides, gestion élégante des erreurs réseau.
- **Règle de latence** : Toute interaction fréquente (frappe au clavier, navigation, filtre) doit répondre en moins de 100 ms (ressenti instantané).

### Pilier 5 : Le Pragmatisme Technologique (*Boring Technology*)
*Règle d'or de Dan McKinley (Choose Boring Technology)*
- Utiliser des technologies éprouvées, ennuyeuses et fiables pour 95% de la stack (Postgres, Node/TypeScript, Python, Go, frameworks Web stables).
- Ne réserver l'innovation technique radicale (IA générative, Vector DBs, Edge Computing) qu'à l'endroit exact où elle confère un avantage compétitif 10x au produit.
- Éviter la complexité distribuée (microservices prématurés, Kubernetes pour un MVP, Event Sourcing sans volume réel).

### Pilier 6 : L'Obsession des Métriques de Comportement Réel
- Un Product Engineer instrumente le code dès la première commit :
  - **Événements d'activation** : Combien d'utilisateurs franchissent le cap du *Aha! Moment* ?
  - **Drop-off funnel** : Où abandonnent-ils exactement dans le parcours ?
  - **Feature Usage** : Les utilisateurs reviennent-ils utiliser la fonction le lendemain (Cohort Retention Day 1, Day 7, Day 30) ?
- Démasquer l'écart fondamental entre ce que les gens disent vouloir et ce qu'ils font réellement dans le logiciel.

---

## 3. Le Rôle du Product Engineer face au Piège du "Faux Produit"

Le rôle central du Product Engineer dans notre framework est d'agir comme un **garde-fou contre l'illusion d'avancement**. 
Quand une équipe s'emballe sur une idée séduisante, le Product Engineer pose les questions qui dérangent :

1. **"Quel comportement existant chez l'utilisateur cherchons-nous à remplacer ?"** (Si l'utilisateur ne dépense pas déjà du temps, de l'argent ou de l'énergie pour résoudre ce problème avec Excel, WhatsApp ou du papier, le problème n'existe pas).
2. **"Quel est le coût de maintenance à 1 an de cette feature ?"**
3. **"Pouvons-nous tester la demande réelle sans écrire une seule ligne de code backend ?"** (Concierge MVP, Wizard of Oz, Fake Door / Smoke Test).
4. **"Si nous ne livrons pas cette fonctionnalité, qu'est-ce qui casse concrètement pour l'utilisateur ?"**

---

## 4. Les Règles d'Or au Quotidien

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. Ne jamais confondre vélocité de code et création de valeur.        │
│ 2. Parler au client avant d'ouvrir son éditeur de code.                │
│ 3. Réduire le périmètre jusqu'à ce que ça devienne inconfortable.      │
│ 4. Livrer la première version en jours, pas en mois.                  │
│ 5. Traiter la dette produit (features inutiles) avec la même rigueur   │
│    que la dette technique : supprimer le code mort pour l'utilisateur.│
└────────────────────────────────────────────────────────────────────────┘
```
