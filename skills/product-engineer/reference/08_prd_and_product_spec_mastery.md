# 08. Rédaction de PRD & Spécifications Produit d'Élite

> *"Un document de spécification produit (PRD) n'est pas un contrat légal bureaucratique figé dans le marbre : c'est un outil d'alignement impitoyable conçu pour clarifier le problème, tuer les ambiguïtés et définir précisément ce qu'on NE va PAS construire."*

---

## 1. Pourquoi la plupart des PRD échouent

La majorité des spécifications traditionnelles pèchent par trois maux :
1. **Le roman de 40 pages** que personne ne lit et qui est obsolète avant même le premier commit.
2. **L'omission des "Non-Goals"** : Tout le monde s'accorde sur les grandes lignes, mais personne n'a acté ce qui est expressément exclu du périmètre, provoquant une dérive de portée (*Scope Creep*).
3. **L'absence de métriques de succès vérifiables** : On livre une feature, puis on passe à la suivante sans jamais mesurer si le comportement utilisateur a changé.

---

## 2. Les 8 Sections Obligatoires du PRD Canonique

Un document produit rédigé par un Product Engineer doit respecter cette structure unifiée :

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. RÉSUMÉ & ÉTAT DE L'ART                                              │
│    • Une phrase de pitch : Qui, Quoi, Quel résultat.                   │
│    • Statut du document (Draft / In Review / Approved / Shipped).      │
│    • Équipe responsable (Lead Product Engineer, Designer, PM).         │
│                                                                        │
│ 2. LE PROBLÈME RÉEL (Evidence-Based)                                   │
│    • Douleur vécue par l'utilisateur (citations directes, tickets).    │
│    • Pourquoi les alternatives existantes échouent-elles ?             │
│    • Conséquence du statu quo (perte de temps, d'argent, churn).       │
│                                                                        │
│ 3. LES NON-OBJECTIFS (Out of Scope / Anti-Périmètre)                   │
│    • La liste explicite et numérotée de ce que nous refusons de coder  │
│      dans cette version (ex: "Pas de support multilingue en V1",      │
│      "Pas d'export PDF personnalisé", "Pas d'application mobile").     │
│                                                                        │
│ 4. PERSONAS & SCÉNARIOS PRINCIPAUX                                     │
│    • Qui est l'acteur principal ? Quel est son niveau de tech-savvy ?  │
│    • Parcours utilisateur pas-à-pas (du point d'entrée au résultat).   │
│                                                                        │
│ 5. MÉTRIQUES DE SUCCÈS & CONTRE-MÉTRIQUES                              │
│    • Métrique primaire (North Star) : ex: Taux de complétion > 70%.   │
│    • Contre-métrique (Guardrail) : ex: Le temps de chargement de la    │
│      page ne doit pas augmenter de plus de 50 ms ; le volume de        │
│      tickets de support ne doit pas augmenter.                         │
│                                                                        │
│ 6. SPÉCIFICATIONS FONCTIONNELLES & HISTOIRES UTILISATEUR               │
│    • User Stories au format standardisé Given / When / Then.           │
│    • Critères d'acceptation stricts et vérifiables.                    │
│                                                                        │
│ 7. GESTION DES ÉTATS LIMITES (Edge Cases & Erreurs)                    │
│    • Que voit l'utilisateur quand il n'y a aucune donnée (Empty state)?│
│    • Que se passe-t-il en cas de perte réseau ou de timeout API ?      │
│    • Comment sont gérées les permissions insuffisantes ?               │
│                                                                        │
│ 8. PLAN DE DÉPLOIEMENT PHASÉ (Phased Rollout)                          │
│    • Phase 0 : Spike technique & prototype interactif (2 jours).       │
│    • Phase 1 : Dogfooding interne (l'équipe teste son propre outil).    │
│    • Phase 2 : Bêta privée sur 10 clients sélectionnés.                │
│    • Phase 3 : Déploiement général (GA) avec feature flag progressif.  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Comment Rédiger des User Stories Irréprochables

Une User Story floue entraîne des allers-retours exaspérants entre développeurs et designers. Le standard d'excellence est la syntaxe **Gherkin (Given / When / Then)** :

### Exemple :
```gherkin
Scénario : Validation d'un paiement en 1-clic avec carte enregistrée
  ÉTANT DONNÉ QUE l'utilisateur possède une carte bancaire valide enregistrée
  ET QU'IL se trouve sur la page de récapitulatif de commande
  QUAND il clique sur le bouton "Payer maintenant (49 €)"
  ALORS le bouton affiche immédiatement un micro-indicateur de chargement
  ET une requête idempotente est soumise à Stripe sous 200 ms
  ET en cas de succès, la page redirige vers la confirmation avec son reçu PDF téléchargeable
  ET un email de confirmation est expédié en tâche de fond.

Scénario alternatif : Carte refusée pour fonds insuffisants
  QUAND la banque émettrice renvoie une erreur "insufficient_funds"
  ALORS l'interface reste sur la page de paiement sans recharger le formulaire
  ET un message clair en français s'affiche : "Votre banque a refusé la transaction. Veuillez utiliser une autre carte."
  ET le champ de saisie de nouvelle carte reçoit immédiatement le focus.
```

---

## 4. La Règle des "Contre-Métriques" (Guardrail Metrics)

Chaque fois qu'une équipe optimise une métrique cible, le système a tendance à tricher ou à dégrader une autre partie du produit (Loi de Goodhart) :

- *Si vous optimisez le nombre de clics sur un bouton* $\rightarrow$ l'équipe peut être tentée d'utiliser des dark patterns trompeurs.
- *Contre-métrique associée* : Le taux de désabonnement (churn) ou le volume de plaintes utilisateurs.
- *Si vous optimisez la vitesse de livraison d'une feature* $\rightarrow$ l'équipe peut accumuler des régressions critiques.
- *Contre-métrique associée* : Le taux d'erreurs 5xx en production ou le taux de crash de l'application.
