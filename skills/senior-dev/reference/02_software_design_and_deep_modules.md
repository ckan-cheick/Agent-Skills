# Sous-Domaine 02 : Software Design, Modules Profonds & Critiques du Clean Code

Ce guide présente la théorie de la conception logicielle selon **John Ousterhout** (*A Philosophy of Software Design*), les critiques pragmatiques du Clean Code dogmatique (**Carson Gross / HTMX**) et les fondations de l'ingénierie moderne (**Matt Pocock**).

---

## 1. La Nature de la Complexité Logicielle (John Ousterhout)

> **"La complexité est tout ce qui touche à la structure d'un système logiciel et qui le rend difficile à comprendre et à modifier."**  
> — John Ousterhout (Professeur à Stanford, créateur de Tcl et co-auteur de Raft)

La complexité n'apparaît pas d'un coup : elle s'accumule de manière incrémentale par une multitude de petites décisions négligées (*Complexity is incremental*).

### Les 3 Symptômes Majeurs de la Complexité :
1. **Change Amplification (Amplification du Changement)** :  
   Une modification apparemment simple nécessite de retoucher du code à une dizaine d'endroits différents dans le projet.
2. **Cognitive Load (Charge Cognitive)** :  
   Pour effectuer une modification mineure, le développeur doit charger dans sa mémoire vive une quantité massive de connaissances contextuelles sur des modules annexes.
3. **Unknown Unknowns (Inconnues Inconnues - Le pire danger)** :  
   Il n'est pas évident d'identifier quels fichiers ou fonctions doivent être modifiés pour accomplir une tâche, menant inévitablement à des régressions silencieuses.

---

## 2. Le Concept Révolutionnaire : Modules Profonds vs Modules Peu Profonds

```
Module Peu Profond (Shallow Module)        Module Profond (Deep Module) - IDÉAL SENIOR
┌─────────────────────────────────┐        ┌─────────────────────────────────┐
│        Interface Large          │        │      Interface Très Simple      │
│     (Beaucoup de méthodes       │        │  (1 ou 2 méthodes explicites)   │
│      et de paramètres)          │        └────────────────┬────────────────┘
├─────────────────────────────────┤                         │
│         Implémentation          │                         │ Masque une logique
│             Mince               │                         │ riche, complexe,
│       (Peu de valeur ajoutée)   │                         │ optimisée & robuste
└─────────────────────────────────┘                         ▼
                                           ┌─────────────────────────────────┐
                                           │         Implémentation          │
                                           │         Profonde & Riche        │
                                           │   (Gestion d'erreurs, cache,    │
                                           │    concurrence, parsing)        │
                                           └─────────────────────────────────┘
```

### A. Le Module Profond (Deep Module)
- **Définition** : Fournit une valeur fonctionnelle puissante et robuste derrière une **interface d'utilisation minimale, simple et intuitive**.
- **Exemple classique** : Le système d'E/S de fichiers Unix : 5 méthodes simples (`open`, `read`, `write`, `close`, `seek`) masquent des centaines de milliers de lignes de gestion de tampons mémoire, d'accès disque, de permissions, de blocs physiques et de pilotes matériels.
- **Bénéfice** : Réduit drastiquement la charge cognitive des consommateurs du module.

### B. Le Piège du Module Peu Profond (Shallow Module)
- **Définition** : Offre une interface presque aussi complexe que l'implémentation qu'elle contient.
- **Exemple** : Créer une classe `UserEmailWrapper` qui ne fait que transférer `user.getEmail()` sans ajouter de valeur métier.
- **Conséquence** : Multiplie les couches d'indirection et augmente la complexité globale sans masquer aucun détail gênant.

---

## 3. Critiques Pragmatiques du Clean Code Dogmatique

Plusieurs architectes et auteurs majeurs ont démontré les dérives d'une application zélée des règles d'Uncle Bob :

### A. Le Piège du Sur-Découpage (Over-Decomposition)
- **Problème** : Découper systématiquement une fonction linéaire de 35 lignes en 8 micro-fonctions de 3 lignes ne simplifie pas le système : cela détruit le fil conducteur de lecture (*control flow*).
- **Conséquence** : Le développeur est forcé de sauter constamment d'une méthode à l'autre ou d'ouvrir 10 onglets pour comprendre une opération simple.
- **Recommandation Senior** : Conserver la logique séquentielle ensemble tant qu'elle relève du même niveau d'abstraction et n'est pas réutilisée ailleurs (*Colocation of logic*).

### B. Carson Gross (Créateur de HTMX) : Plaidoyer pour les Méthodes Cohésives
- *Steve McConnell (Auteur de Code Complete)* et des études empiriques sur de grands projets stables (Linux, Chromium, IntelliJ, Redis) prouvent qu'il n'existe **aucune corrélation linéaire négative** entre la longueur d'une méthode (jusqu'à 100-150 lignes) et la densité de bugs, pourvu que la fonction ait une **forte cohésion fonctionnelle**.
- Trop de petites abstractions et de classes intermédiaires créent une dette d'indirection qui rend le traçage des pannes cauchemardesque en production à 3h du matin.

### C. Pragmatisme de Marché vs Perfectionnisme
- Dans une entreprise ou un produit à forte vélocité, chercher le code théoriquement parfait dès le premier commit peut couler le business.
- Le rôle d'un ingénieur senior est de savoir naviguer sur le curseur : accepter une dette technique maîtrisée pour valider une hypothèse marché, tout en posant des frontières nettes permettant un refactoring aisé ultérieurement.

---

## 4. Programmation Tactique vs Programmation Stratégique

| Dimension | Tornade Tactique (Tactical Tornado) | Ingénieur Stratégique (Senior) |
| :--- | :--- | :--- |
| **Objectif** | Faire marcher le ticket le plus vite possible sans penser à la suite. | Rendre le système plus facile à modifier pour le prochain ticket. |
| **Gestion du code** | Accumule les rustines (`if`, patchs rapides, copy-paste). | Réfracte l'architecture et conçoit des interfaces profondes. |
| **Investissement temps** | 100 % sur la livraison immédiate. | 80-90 % sur le ticket, **10-20 % investi dans l'amélioration de la conception**. |
| **Résultat à 1 an** | Base de code sclérosée, vélocité divisée par 5, bugs permanents. | Vélocité constante, onboarding aisé, système modulaire et stable. |

---

## 5. Matt Pocock : *Software Fundamentals Matter More Than Ever*

À l'ère des assistants de code IA :
1. **Le code n'a jamais été aussi cher** : L'IA produit du code à coût nul, mais le coût de maintenance et de compréhension humaine a explosé.
2. **Définir les Coutures d'Intégration (Seams)** :  
   Un senior conçoit d'abord des frontières typées et étanches (interfaces profondes, contrats d'API, schémas de validation), puis délégue l'implémentation interne détaillée à l'IA ou aux développeurs juniors.
3. **Boucles de Rétroaction Multiples** :  
   Typage statique strict sans compromis (`noImplicitAny`, validation Zod/Pydantic), suites de tests unitaires ultra-rapides et vérifications automatisées.
