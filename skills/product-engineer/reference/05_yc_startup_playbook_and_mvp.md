# 05. Le Playbook Startup Y Combinator & MVP Ultra-Rapide

> Conseil classique de Y Combinator, reformulé : au début, seules deux choses créent de la valeur, parler aux utilisateurs et écrire du code.

---

## 1. Les 6 Commandements de Y Combinator pour le Product Engineer

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. Lancer la V1 en moins de 4 à 8 semaines maximum.                    │
│    Si vous n'avez pas un peu honte de votre première version livrée,   │
│    c'est que vous avez lancé beaucoup trop tard (Reid Hoffman).        │
│                                                                        │
│ 2. Parler à des utilisateurs chaque semaine.                          │
│    Pas de réunions d'équipe interminables, pas de comités de pilotage. │
│    Le contact direct avec le monde extérieur est l'unique boussole.    │
│                                                                        │
│ 3. Faire des choses qui ne sont pas scalables (Do Things that Don't   │
│    Scale - Paul Graham).                                               │
│    Recruter les 20 premiers utilisateurs à la main, un par un.         │
│    Les installer manuellement, configurer leur compte en visio.       │
│                                                                        │
│ 4. Viser un problème où les "cheveux brûlent" (Hair on fire).          │
│    Si quelqu'un a les cheveux en feu, il achètera un extincteur même   │
│    s'il est moche, cher et lourd à porter. Cherchez ce type d'urgence. │
│                                                                        │
│ 5. Construire ce que vous voulez pour vous-même.                       │
│    Les meilleures idées émergent naturellement quand vous vivez à la   │
│    frontière technologique et construisez ce qui vous manque à vous.   │
│                                                                        │
│ 6. Atteindre la "Ramen Profitability" au plus vite.                    │
│    Gagner assez d'argent pour couvrir les charges vitales minimales    │
│    donne une liberté infinie pour construire sans dépendre d'un tour   │
│    de table d'investisseurs.                                          │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Le Piège des "Faux Proxies" de Travail

Le danger mortel qui guette les ingénieurs est de se réfugier dans des tâches techniques complexes mais stériles pour éviter la confrontation avec le marché :

| Faux Progrès (Distraction Toxique) | Vrai Progrès de Product Engineer |
| :--- | :--- |
| Passer 2 semaines à configurer un cluster Kubernetes multi-régions. | Déployer un monolithe sur Render/Fly.io/Vercel en 15 minutes. |
| Débattre du choix de microservices vs monolith modulaire. | Écrire une base Postgres unique avec 4 tables bien typées. |
| Rédiger des statuts juridiques, un logo 3D et des cartes de visite. | Récupérer 5 engagements d'achat écrits par email. |
| Mettre en place un système de design system complet de 40 composants. | Utiliser Tailwind UI / Shadcn avec 5 composants essentiels. |
| Écrire une suite de 300 tests end-to-end sur des specs mouvantes. | Coder 10 tests unitaires critiques sur les calculs financiers et tester le reste à la main. |

---

## 3. La Formule de Sam Altman : Évaluer une Idée de Produit

D'après Sam Altman, une grande opportunité produit coche 4 facteurs :

1. **Un petit marché en croissance exponentielle** : Il vaut mieux détenir 80% d'un marché qui pèse 5 millions aujourd'hui mais croît de 100% par an, que 0,01% d'un marché mature qui stagne.
2. **Un problème fréquent** : Un outil utilisé plusieurs fois par jour (messagerie, terminal, IDE, gestionnaire de tâches) crée des habitudes indélogeables, contrairement à un outil utilisé une fois par an (déclaration fiscale).
3. **Une thèse claire sur "Pourquoi maintenant ?" (*Why Now?*)** : Qu'est-ce qui vient de changer dans le monde (technologie LLM récente, nouvelle loi européenne, démocratisation d'une API) qui rend ce produit possible aujourd'hui alors qu'il était impossible il y a 3 ans ?
4. **Facile à expliquer en une phrase simple** : Si l'explication nécessite plus de 15 secondes ou 3 subordonnées, l'idée est encore floue dans l'esprit des fondateurs.

---

## 4. Protocole de Validation en 14 Jours Chrono

```
JOUR 1-3   : Entretiens Mom Test avec 10 utilisateurs potentiels.
JOUR 4     : Synthèse de la douleur 10x et formalisation de la proposition de valeur.
JOUR 5-6   : Création d'une Landing Page avec proposition claire et réservation/dépôt.
JOUR 7-9   : Partage ciblé dans les communautés où la cible se réunit (Reddit, Discord, LinkedIn).
JOUR 10    : Décision Go / No-Go sur les données réelles (taux de conversion > 5% ?).
JOUR 11-14 : Si Go : Construction du prototype vertical (Smallest Slice) et onboarding manuel du premier utilisateur payant.
```
