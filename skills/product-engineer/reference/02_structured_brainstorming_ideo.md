# 02. Brainstorming Structuré & Techniques d'Idéation (IDEO & Design Sprint)

> *"La meilleure façon d'avoir une bonne idée est d'en avoir beaucoup."* — Linus Pauling

Le brainstorming en Product Engineering n'est pas une discussion informelle au café où la personne la plus bruyante ou le supérieur hiérarchique (effet HiPPO : *Highest Paid Person's Opinion*) impose son avis. C'est un protocole rigoureux en deux phases distinctes : **Divergence** (explorer l'espace des solutions sans censure) puis **Convergence** (filtrer et prioriser impitoyablement selon l'impact et la faisabilité).

---

## 1. Les 7 Règles d'Or du Brainstorming IDEO

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. Reporter tout jugement critique (Defer Judgement)                  │
│    Aucune idée n'est qualifiée de "nulle", "impossible" ou "trop chère" │
│    pendant la phase de divergence. Le filtre critique vient après.     │
│                                                                        │
│ 2. Encourager les idées extrêmes ou folles (Encourage Wild Ideas)     │
│    Il est plus facile d'édulcorer une idée audacieuse que de rendre    │
│    géniale une idée banale. Les percées viennent souvent des extrêmes. │
│                                                                        │
│ 3. Construire sur les idées des autres (Build on Ideas - "Oui, et...") │
│    Remplacer les "Non, mais..." par "Oui, et si on ajoutait...".       │
│    L'hybridation d'idées produit les concepts les plus résilients.     │
│                                                                        │
│ 4. Rester focalisé sur le problème central (Stay Focused on the Topic) │
│    Le challenge doit être formalisé en amont sous la forme :           │
│    "Comment pourrions-nous... [résoudre ce problème pour cette cible]?" │
│                                                                        │
│ 5. Une seule conversation à la fois (One Conversation at a Time)      │
│    Écoute active, pas de discussions parallèles qui diluent l'énergie. │
│                                                                        │
│ 6. Être visuel (Be Visual)                                            │
│    Un schéma rapide, un diagramme de flux ou un wireframe sur un coin  │
│    de nappe vaut 1 000 descriptions verbales ambiguës.                 │
│                                                                        │
│ 7. Viser la quantité maximale (Go for Quantity)                       │
│    Objectif : 50 à 100 idées brutes générées avant d'en choisir 3.     │
│    Les 15 premières idées sont toujours des évidences ou des clichés.  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Le Protocole en Double Diamant : Divergence vs Convergence

```
           PHASE 1 : DIVERGENCE                  PHASE 2 : CONVERGENCE
       (Ouvrir l'espace des possibles)         (Réduire et sélectionner)

             ▲                                             ▲
            / \                                           / \
           /   \                                         /   \
          /     \                                       /     \
         /  100  \                                     /   3   \
        /  idées  \                                   / idées  \
       /   brutes  \                                 / retenues \
      ◄─────────────►                               ◄───────────►
      Brainwriting,                                 Dot-voting,
      Crazy Eights,                                 Matrice Impact/Effort,
      Inversion technique                           Filtre Anti-Fake
```

---

## 3. Techniques d'Idéation Divergente Recommandées

### A. Le Silent Brainwriting (Écriture Silencieuse)
- **Pourquoi** : Empêche les extravertis de monopoliser la parole et neutralise la pression hiérarchique.
- **Protocole** : 
  1. Chacun écrit en silence 3 idées sur 3 post-its ou cartes numériques pendant 3 minutes.
  2. Chaque participant passe sa feuille à son voisin de droite.
  3. Le voisin a 3 minutes pour enrichir, combiner ou détourner les idées de la feuille reçue.
  4. Réaliser 3 tours. En 10 minutes, une équipe de 4 personnes génère 36 idées hybrides.

### B. Le "Crazy Eights" (Inspiré du Design Sprint Google Ventures)
- **Objectif** : Forcer le cerveau à dépasser les solutions évidentes par la contrainte de temps extrême.
- **Protocole** :
  1. Prendre une feuille A4 pliée en 8 rectangles égaux (ou un canevas numérique).
  2. Chaque participant a **60 secondes par rectangle** pour esquisser visuellement une variation distincte de la solution.
  3. Chronomètre total : 8 minutes pour 8 idées par participant.
  4. Les 3 premières cases contiennent généralement les solutions classiques ; les cases 6 à 8 révèlent les concepts les plus innovants.

### C. La Méthode de l'Inversion (Worst Possible Idea)
- **Principe de Charlie Munger** : *"Invert, always invert."*
- **Question directrice** : *"Comment pourrions-nous concevoir le pire produit possible pour cette situation ? Comment aggraver délibérément la douleur de l'utilisateur ?"*
- **Application** : Lister 10 façons de détruire l'expérience utilisateur, puis inverser chaque idée pour faire émerger des garde-fous essentiels et des fonctionnalités contre-intuitives.

---

## 4. Phase de Convergence : De 100 Idées à 3 Hypothèses Testables

Une fois la masse d'idées générée, l'équipe passe au tri impitoyable :

### 1. Regroupement par Affinité (*Clustering*)
- Regrouper les idées similaires sous des thèmes parapluies (ex: Automatisation en tâche de fond, Simplification de l'interface, Feedback communautaire).

### 2. Le Dot-Voting Pondéré
- Chaque participant dispose de 3 pastilles de vote (idéalement : 1 vote "Faisabilité immédiate", 1 vote "Impact business maximal", 1 vote "Idée de rupture / Coup de cœur").
- Les votes sont posés simultanément et en silence pour éviter l'effet d'entraînement.

### 3. La Matrice de Priorisation Valeur x Complexité

```
  Impact Utilisateur & Business
      ▲
      │  ┌───────────────────────────┬───────────────────────────┐
      │  │      2. PARIS STRATÉGIQUES │     1. QUICK WINS         │
  Haut│  │   (Investir si validé)    │   (À faire en premier)    │
      │  ├───────────────────────────┼───────────────────────────┤
      │  │      4. POUBELLE IMMÉDIATE │     3. DISTRACTIONS       │
   Bas│  │   (Rejeter sans pitié)    │   (Nice to have / Pièges) │
      │  └───────────────────────────┴───────────────────────────┘
      └─────────────────────────────────────────────────────────────►
          Haute                                         Basse
                              Complexité Technique
```

---

## 5. La Règle de Sortie du Brainstorming

Un brainstorming ne se termine **JAMAIS** par une simple liste d'idées dans un fichier perdu. Il doit déboucher immédiatement sur :
1. **Une phrase de problème univoque** : *"Pour [cible], qui souffre de [douleur précise], nous proposons [solution sélectionnée]."*
2. **Le propriétaire désigné** (*Lead Product Engineer* responsable du spike).
3. **Le critère de falsification** : *"Notre idée est considérée comme fausse si [mesure d'échec observable dans les 7 jours]."*
