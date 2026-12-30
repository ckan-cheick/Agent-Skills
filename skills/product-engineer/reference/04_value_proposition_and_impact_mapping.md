# 04. Proposition de Valeur & Impact Mapping

> *"Les clients n'achètent pas votre produit ; ils achètent une meilleure version d'eux-mêmes et l'élimination d'une douleur insupportable."*

---

## 1. L'Équation du Ratio Gain/Pain 10x (Michael Skok)

Pour qu'un client abandonne ses habitudes existantes (le statu quo ou un concurrent installé), la valeur perçue de votre solution doit surcompenser massivement la friction du changement :

$$\frac{\text{Gain Non Linéaire Apporté}}{\text{Douleur du Changement (Inertie + Coût + Risque)}} \ge 10\times$$

```
                           GAIN PERÇU (10x)
    ┌─────────────────────────────────────────────────────────────┐
    │  • Vitesse décuplée (10x plus rapide que la méthode manuelle)│
    │  • Économie financière directe mesurable (€€)               │
    │  • Statut social / Réduction drastique du stress             │
    └──────────────────────────────┬──────────────────────────────┘
                                   │
                      DOIT ÉCRASER TOTALEMENT
                                   │
                                   ▼
                       DOULEUR D'ADOPTION (1x)
    ┌─────────────────────────────────────────────────────────────┐
    │  • Coût financier de la licence / abonnement                │
    │  • Temps d'apprentissage et de formation de l'équipe        │
    │  • Risque de perte de données ou d'échec de migration       │
    │  • Inertie psychologique : "On a toujours fait comme ça"    │
    └─────────────────────────────────────────────────────────────┘
```

Si le gain n'est que de 10% ou 20% (1,2x), **le produit échouera commercialement**, car l'inertie humaine et le coût de changement dévoreront le bénéfice marginal.

---

## 2. Le Filtre des 3 "D" (Innovation Durable)

Pour être pérenne et rentable, l'innovation technique doit combiner les 3 "D" :

1. **Discontinue (*Discontinuous innovation*)** : Elle transforme la manière d'accomplir la tâche plutôt que d'ajouter une coche supplémentaire sur une checklist.
2. **Défendable (*Defensible technology / moats*)** : Elle possède des barrières à l'entrée : effets de réseau, intégrations profondes de données d'entreprise, algorithmes propriétaires ou vitesse d'exécution inaccessible aux copieurs.
3. **Disruptive sur le modèle économique (*Disruptive economics*)** : Elle permet d'offrir une structure de coût 5x à 10x inférieure (ex: automatisation logicielle remplaçant une prestation de conseil facturée à l'heure).

---

## 3. Le Canevas Canonique de Proposition de Valeur

Chaque initiative produit doit pouvoir être résumée dans ce template strict sans jargon marketing :

```
Pour ................................ [Segment de clientèle cible précis]
Qui souffre de ...................... [Problème urgent, non résolu et coûteux]
Notre produit ....................... [Nom du produit / de la fonctionnalité]
Est une solution de ................. [Catégorie de produit familière]
Qui permet de ....................... [Bénéfice clé unique et quantifiable]
À la différence de .................. [Principal alternatif / concurrent / statu quo Excel]
Notre solution se distingue par ..... [Différenciateur unique 10x / Secret technique]
```

---

## 4. L'Impact Mapping (Gojko Adzic)

L'Impact Mapping est la technique reine pour reconnecter chaque ligne de code écrite à un objectif business vérifiable. Elle empêche l'écueil classique où les développeurs codent des fonctionnalités sans savoir à quoi elles servent.

```
┌─────────────────────────────────────────────────────────────────────────┐
│ WHY (Objectif Business)                                                 │
│ "Augmenter de 25% la conversion des utilisateurs gratuits en payants    │
│  d'ici la fin du T2."                                                   │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ WHO (Acteurs cibles)                                                    │
│ "Les freelances tech qui génèrent plus de 5 factures par mois."         │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ HOW (Changement de Comportement Utilisateur Souhaité)                   │
│ "Ils créent et envoient leur première facture en moins de 60 secondes   │
│  dès leur première session."                                            │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ WHAT (Livrables Techniques / Features Minimales)                        │
│ 1. Importation automatique des coordonnées bancaires via IBAN.          │
│ 2. Envoi direct par lien magique SMS/WhatsApp.                          │
│ 3. Bouton de paiement Stripe instantané préconfiguré.                   │
└─────────────────────────────────────────────────────────────────────────┘
```

> **Règle de fer de l'Impact Mapping** : Si une feature candidate dans un backlog ne peut pas être reliée à un maillon `HOW` et `WHY`, **elle est immédiatement éliminée du périmètre**.

---

## 5. De MVP à MLP (*Minimum Lovable Product*)

Un MVP bâclé et hideux ne valide rien : si les utilisateurs le rejettent, on ne sait pas si c'est parce que le problème n'existe pas ou parce que l'expérience est repoussante.

Le **Minimum Lovable Product (MLP)** prône de réduire drastiquement la largeur du scope pour maximiser la profondeur de qualité :

```
      MVP Dépassé (Large mais superficiel)        MLP Moderne (Étroit mais sublime)
      ┌──────────────────────────────────┐        ┌────────┐
      │  Feature A (bâclée / pleine de bugs)│        │        │
      ├──────────────────────────────────┤        │Feature │ <── Résout UN SEUL
      │  Feature B (incomplète)          │        │   A    │     problème avec
      ├──────────────────────────────────┤        │        │     excellence, goût,
      │  Feature C (lente / instable)    │        │Sublime │     vitesse et élégance
      └──────────────────────────────────┘        └────────┘
```
