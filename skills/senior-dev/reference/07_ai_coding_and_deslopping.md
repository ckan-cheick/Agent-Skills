# Sous-Domaine 07 : Ingénierie IA, Anti-Slop, De-Slopping & Vibe Coding

Ce guide analyse le piège du **Vibe Coding**, le phénomène du **Code Slop** généré par les assistants IA, les méthodes de **De-Slopping** et les risques de sécurité de la chaîne d'approvisionnement (*Supply Chain Attacks*).

---

## 1. Le Piège du "Vibe Coding" & La Dette de Vérification

### A. Définition du "Vibe Coding"
Le *Vibe Coding* désigne la pratique consistant à concevoir des applications uniquement en enchaînant des prompts en se basant sur le ressenti visuel et des tests superficiels, **sans comprendre le code généré sous-jacent**.

### B. Les Effets Pervers Démontrés
1. **La Dette de Vérification (Verification Debt - Werner Vogels, CTO Amazon)** :  
   L'IA génère du code plus vite qu'un être humain ne peut le relire et le comprendre. Chaque bloc de code intégré sans compréhension est une dette technique contractée à taux d'usure, remboursée dans la douleur lors d'une panne critique en production.
2. **La Boucle d'Erreur Récursive (The Recursive Error Loop)** :  
   Face à une trace d'erreur rouge dans le terminal, le développeur non-senior copie-colle aveuglément le message à l'IA. L'assistant propose un correctif rapide qui masque le symptôme en ajoutant une couche d'indirection bancale, créant de nouvelles incohérences. La base de code se dégrade rapidement en un sac de nœuds imprévisible.
3. **L'Effondrement de Capacité selon l'Échelle** :
   - *Niveau 1 (Fonction isolée, algorithme pur)* : L'IA excelle (> 90 % de succès).
   - *Niveau 2 (Fonctionnalité multi-fichiers)* : La précision chute, l'IA duplique des fonctions utilitaires existantes.
   - *Niveau 3 (Architecture système globale)* : L'IA s'effondre sans directives strictes imposées par l'humain.

---

## 2. Pourquoi les IA Génèrent du "Slop" (Code Médiocre)

Les études empiriques récentes (**Sonar**, **CodeRabbit**, et le rapport **GitClear** sur 623 millions de lignes de code analysées) révèlent des dérives massives :
- L'IA produit en moyenne **2,3x plus de lignes verbeuses** que les ingénieurs humains chevronnés.
- L'IA introduit **1,4x plus de bugs critiques** et **1,7x plus d'erreurs majeures de logique**.
- Le taux de duplication de code a bondi de **+81 %** depuis l'adoption massive des assistants de génération.
- **Le benchmark SlopCodeBench (Université du Wisconsin)** démontre que lorsqu'on confie des tâches évolutives successives à un agent sans supervision senior, la qualité architecturale s'effondre en quelques itérations.

---

## 3. Méthodologies de "De-Slopping" (Assainissement de Codebase)

Le *De-Slopping* est l'art de nettoyer une base de code dégradée par des générations d'IA non supervisées :

```mermaid
flowchart TD
    A["Codebase Contaminée par le Slop"] --> B["1. Détection des Modules Peu Profonds (Shallow Modules)"]
    B --> C["2. Fusion et Encapsulation en Modules Profonds (Deep Modules)"]
    C --> D["3. Élimination du Code Mort et des Duplications (+81%)"]
    D --> E["4. Verrouillage par Linters Anti-Slop (Oxlint / ESLint)"]
    E --> F["Codebase Saine, Dense et Typée Strictement"]
```

### A. Un Protocole d'Assainissement Régulier
Exécuter régulièrement un protocole d'assainissement ciblé :
1. **Élimination de la duplication** : Remplacer 4 variantes d'une fonction d'extraction de date générées dans 4 fichiers différents par un utilitaire unique et testé.
2. **Suppression du code mort** : Chasser les fonctions, variables et types orphelins que l'IA a laissés derrière elle lors de corrections intermédiaires.
3. **Suppression des abstractions artificielles** : Éliminer les interfaces à implémentation unique créées sans raison par l'IA.

### B. Le Patron "Improve Codebase Architecture" (Matt Pocock)
1. Identifier les coutures d'intégration (*Seams*) naturelles de l'application.
2. Concevoir une interface profonde avec typage strict (TypeScript / Zod).
3. Reléguer l'implémentation détaillée derrière cette interface et interdire aux autres fichiers d'accéder aux détails internes.

---

## 4. Sécurité & Attaques de la Chaîne d'Approvisionnement

### A. Sécurisation des Prompts et Fuites de Données
1. **Principe de Minimisation Stricte** : Ne jamais soumettre l'intégralité d'un référentiel privé à un modèle tiers. Ne fournir que l'extrait de code ou l'interface nécessaire.
2. **Données Synthétiques** : Remplacer toute donnée client réelle (PII), clés d'API, adresses IP internes et jetons par des valeurs factices (`sk-test-fake-key`, `user-123@example.com`).

### B. L'Attaque par "Slop Squatting" (Hallucination de Dépendances)
- **Le risque** : Les modèles de langage hallucinent régulièrement des noms de bibliothèques tierces plausibles qui n'existent pas encore (ex: `npm install auth0-nextjs-helper-v2`).
- **L'attaque** : Des pirates surveillent les hallucinations courantes et publient sur npm ou PyPI des paquets malveillants portant exactement ces noms inventés par l'IA.
- **Règle absolue senior** : Vérifier manuellement l'existence, la légitimité, le nombre de téléchargements et la maintenance de **tout paquet suggéré par l'IA** avant de l'ajouter au `package.json` ou `requirements.txt`.
