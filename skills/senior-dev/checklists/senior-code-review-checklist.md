# Grille d'Évaluation de Revue de Code Senior (Senior Code Review Scorecard)

Utilisez cette grille en 15 points lors de chaque revue de Pull Request pour évaluer si le code répond aux standards d'ingénierie d'un développeur senior.

---

## 1. Clarté & Lisibilité (Clean Code & Software Design)
- [ ] **1. Révélation d'intention** : Les noms de variables, fonctions et classes expriment-ils immédiatement leur rôle sans abréviations cryptiques ni commentaires superflus ?
- [ ] **2. Module Profond (Deep Module)** : Le module offre-t-il une interface d'utilisation simple masquant la complexité interne, ou s'agit-il d'un "module peu profond" inutilement découpé ?
- [ ] **3. Colocation de la logique** : La logique métier séquentielle est-elle conservée ensemble de manière lisible, sans fragmentation excessive en micro-fonctions de 2 lignes ?
- [ ] **4. Absence d'arguments booléens (Flags)** : Les fonctions évitent-elles de prendre des booléens en paramètre pour choisir leur comportement ?

---

## 2. Robustesse & Gestion des Échecs (Backend & Données)
- [ ] **5. Chemin d'échec d'abord (Failure Path First)** : Le code gère-t-il explicitement les timeouts, les déconnexions réseau, les erreurs de validation et les indisponibilités de services ?
- [ ] **6. Idempotence** : Les endpoints ou actions d'écriture sensibles (commandes, paiements, modifications d'état) sont-ils protégés par une clé d'idempotence ou une contrainte d'unicité ?
- [ ] **7. Élimination des valeurs `null`** : Le code évite-t-il de retourner ou de passer `null` ? Les collections vides ou patrons Option/Result sont-ils privilégiés ?
- [ ] **8. Sécurité des schémas & requêtes** : Les données entrantes sont-elles strictement validées par un schéma (Zod/Pydantic) ? Y a-t-il des requêtes N+1 évitables ?

---

## 3. Architecture & Découplage (Clean Architecture)
- [ ] **9. Règle de dépendance respectée** : Les règles métier (Domain/Entities) sont-elles totalement indépendantes des frameworks web, ORMs et bibliothèques tierces ?
- [ ] **10. Encapsulation & Loi de Déméter** : Les objets évitent-ils les chaînes d'appels profondes (*Train Wrecks* du type `a.getB().getC().execute()`) ?
- [ ] **11. Principe Ouvert/Fermé (OCP)** : L'ajout d'une nouvelle variante ou option peut-il se faire sans modifier le code de calcul existant ?

---

## 4. Tests & Observabilité
- [ ] **12. Tests unitaires F.I.R.S.T.** : Les tests s'exécutent-ils en quelques millisecondes sans dépendre du réseau ni d'un état global mutable ?
- [ ] **13. Observabilité & Logs structurés** : Les erreurs critiques sont-elles consignées au format JSON structuré avec le contexte nécessaire (sans fuite de secrets ou PII) ?

---

## 5. Détection Anti-Slop (Code IA non supervisé)
- [ ] **14. Absence de dépendances fantômes ou inutiles** : Aucun nouveau paquet n'a été ajouté pour une fonction réalisable en 20 lignes ?
- [ ] **15. Règle du Boy Scout appliquée** : La Pull Request laisse-t-elle le code touché dans un état plus propre et mieux documenté qu'avant ?
