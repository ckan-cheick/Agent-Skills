# Sous-Domaine 01 : Clean Code & Software Craftsmanship

Ce guide synthétise les principes intemporels de **Clean Code**, d'artisanat logiciel (*Software Craftsmanship*) et d'ingénierie de la qualité logicielle (Robert C. Martin / Uncle Bob, Michael Feathers, Kent Beck).

---

## 1. Philosophie Fondamentale : Le Ratio Lecture / Écriture

> **"Le ratio de temps passé à lire du code par rapport à en écrire est supérieur à 10 pour 1."**  
> — Robert C. Martin

Écrire du code rapidement sans souci de lisibilité ne fait pas gagner de temps : cela ralentit immédiatement toute l'équipe lors des relectures, des revues de code, des évolutions et du débogage.

### Règles d'Or de l'Artisan Logiciel
1. **Règle du Boy Scout** : *"Laissez toujours le terrain de camping plus propre que vous ne l'avez trouvé."*  
   À chaque modification ou commit, améliorez légèrement le code environnant : renommez une variable obscure, découpez une fonction trop longue, supprimez un import mort.
2. **Théorie des Fenêtres Brisées (Broken Window Theory)** :  
   Un mauvais bout de code laissé en place incite psychologiquement les autres développeurs à bâcler les modifications suivantes. Corrigez les saletés techniques dès leur découverte.
3. **Responsabilité Professionnelle** :  
   Les développeurs seniors défendent la qualité architecturale face à la pression des délais. Un chirurgien ne fait pas l'économie de se laver les mains sous prétexte d'urgence ; un ingénieur ne fait pas l'économie des tests et de la clarté sous prétexte de livraison.

---

## 2. Noms Significatifs (Meaningful Names)

- **Révéler l'intention** : Le nom d'une variable, fonction ou classe doit répondre instantanément à trois questions : *Pourquoi existe-t-elle ? Que fait-elle ? Comment s'utilise-t-elle ?*
  - ❌ `let d: number; // temps écoulé en jours`
  - ✅ `let elapsedTimeInDays: number;`
- **Éviter la désinformation** : Ne pas nommer une variable `accountList` si elle contient un `Set` ou une `Map`. Utiliser `accounts` ou `accountGroup`.
- **Faire des distinctions significatives** : Proscrire les doublons vides de sens comme `ProductData`, `ProductInfo`, `ProductRecord` au sein du même domaine.
- **Noms prononçables et cherchables** :
  - ❌ `genymdhms`
  - ✅ `generationTimestamp`
- **Pas de préfixes d'encodage (Hungarian Notation)** : Éviter `m_` pour les attributs privés, ou `IProduct` pour les interfaces. Préférer `Product` pour l'interface et `SqlProductRepository` pour la concrétisation.
- **Ubiquitous Language (Langage du Domaine)** : Utiliser le vocabulaire métier convenu avec les experts produit plutôt que des termes techniques génériques (`claimInsurancePolicy` plutôt que `updateRecord`).

---

## 3. Fonctions et Méthodes

- **Petites (Small)** : Les fonctions idéales font moins de 20 lignes, souvent moins de 10 lignes.
- **Ne faire qu'une seule chose (Single Responsibility Principle - SRP)** : Une fonction doit accomplir une tâche unique, la faire parfaitement et ne faire qu'elle.
- **Un seul niveau d'abstraction par fonction (Stepdown Rule)** :
  Le code doit se lire de haut en bas comme un récit. Une fonction d'orchestration haut niveau ne doit pas contenir de requêtes SQL brutes ou de manipulation de chaînes bas niveau.
- **Nombre d'arguments minimal** :
  - *Idéal* : 0 argument (Niladique) ou 1 argument (Monadique).
  - *Acceptable* : 2 arguments (Dyadique).
  - *À éviter* : 3 arguments (Triadique).
  - *Interdit sauf cas exceptionnel* : > 3 arguments $\rightarrow$ Regrouper dans un objet de configuration typé (ex: `CreateUserDto`).
- **Éliminer les arguments booléens (Flag Arguments)** :
  Passer un booléen en argument (`render(true)`) annonce d'emblée que la fonction fait au moins deux choses différentes. Scinder en deux fonctions explicites : `renderForAdmin()` et `renderForGuest()`.
- **Command-Query Separation (CQS)** :
  Une méthode doit soit **modifier un état** (Commande), soit **retourner une information** (Requête), mais jamais les deux simultanément.
- **Pas d'effets de bord cachés (Side Effects)** :
  Une méthode `checkPassword(user, password)` ne doit pas réinitialiser silencieusement la session de l'utilisateur à son insu.

---

## 4. Objets vs Structures de Données & Loi de Déméter

| Concept | Définition | Force Principale |
| :--- | :--- | :--- |
| **Objets** | Masquent leurs données derrière des abstractions et exposent des comportements publics. | Facilite l'ajout de **nouveaux types** sans modifier les fonctions existantes. |
| **Structures de Données (DTOs)** | Exposent leurs données brutes sans comportement métier significatif. | Facilite l'ajout de **nouvelles fonctions** sans modifier les structures de données. |

### La Loi de Déméter (Law of Demeter)
*"Un module ne doit pas connaître l'intérieur des objets qu'il manipule. Ne parlez qu'à vos amis immédiats."*
- ❌ **Accident de train (Train Wreck)** :
  ```typescript
  const outputDir = context.getOptions().getScratchDir().getAbsolutePath();
  ```
- ✅ **Encapsulation respectée** :
  ```typescript
  const outputDir = context.createScratchFileAbsolutePath();
  ```

---

## 5. Gestion des Erreurs et Élimination de `null`

1. **Préférer les Exceptions / Types Résultat aux codes d'erreur** :
   Les codes d'erreur numériques obligent l'appelant à imbriquer des conditions `if/else` immédiatement après chaque appel. Utiliser des exceptions non vérifiées (*Unchecked Exceptions*) ou des types fonctionnels (`Result<T, E>`).
2. **Ne jamais retourner `null`** :
   Retourner une liste vide (`[]`), une chaîne vide ou employer le patron **Null Object** plutôt que `null`. Cela élimine les cascades de `if (x !== null)` et les `NullPointerException`.
3. **Ne jamais passer `null` en argument** :
   Interdire les paramètres `null` par défaut via le typage strict (`strictNullChecks`).

---

## 6. Les Tests Unitaires & Les 3 Lois du TDD

### Les Critères F.I.R.S.T.
- **F - Fast (Rapides)** : Des milliers de tests doivent s'exécuter en quelques secondes.
- **I - Independent (Indépendants)** : Aucun test ne doit dépendre de l'exécution ou du résultat d'un autre test.
- **R - Repeatable (Répétables)** : Exécutables dans n'importe quel environnement (dev local, CI sans réseau, conteneur).
- **S - Self-Validating (Auto-validables)** : Résultat binaire propre (succès ou échec explicite).
- **T - Timely (Opportuns)** : Écrits au moment opportun, conjointement ou immédiatement avant le code de production.

### Les 4 Règles de Conception Simple (Kent Beck)
Par ordre strict de priorité :
1. **Exécute et réussit tous les tests.**
2. **Ne contient aucune duplication (DRY).**
3. **Exprime clairement l'intention du développeur.**
4. **Minimise le nombre de classes et de méthodes (pas de sur-ingénierie).**
