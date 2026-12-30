# Sous-Domaine 05 : Frontend de Niveau Senior & Navigation dans de Grandes Codebases

Ce guide regroupe les **15 modèles mentaux frontend** indispensables pour un ingénieur senior, ainsi que la méthodologie d'appréhension et d'exploration de codebases massives (*Large Codebase Mastery*).

---

## 1. Les 15 Modèles Mentaux du Développeur Frontend Senior

### 1. Le Chemin de Rendu Critique (Critical Rendering Path)
La séquence d'étapes exécutées par le navigateur pour convertir le code source en pixels :
1. **DOM (Document Object Model)** : Analyse du HTML.
2. **CSSOM (CSS Object Model)** : Analyse du CSS.
3. **Render Tree** : Combinaison du DOM et du CSSOM (uniquement les nœuds visibles à l'écran).
4. **Layout (Reflow)** : Calcul géométrique des positions et des dimensions de chaque élément.
5. **Paint (Repaint)** : Dessin des pixels (couleurs, ombres, textures) dans des couches mémoires (*Layers*).
6. **Compositing** : Fusion des couches par le GPU (utiliser `transform` et `opacity` pour des animations 60 FPS sans déclencher de Layout ni de Paint).

### 2. Les Core Web Vitals (Google UX Metrics)
- **LCP (Largest Contentful Paint)** : Temps de chargement du plus grand élément visible ($\le 2{,}5\text{ s}$).
- **INP (Interaction to Next Paint)** : Réactivité de l'interface aux clics et saisies utilisateur ($\le 200\text{ ms}$).
- **CLS (Cumulative Layout Shift)** : Stabilité visuelle et absence de sauts inattendus de mise en page ($\le 0{,}1$).

### 3. Caching HTTP & Négociation de Contenu
- Maîtriser l'en-tête `Cache-Control` : `public, max-age=31536000, immutable` pour les assets avec hash dans le nom ; `no-cache` ou `stale-while-revalidate=59` pour les pages dynamiques.
- Validation conditionnelle avec `ETag` et `If-None-Match` (réponse `304 Not Modified` sans renvoi du payload).
- Négociation de format (`Accept: image/avif,image/webp`) pour servir automatiquement les formats d'images nouvelle génération les plus légers.

### 4. Code Splitting & Découpage des Bundles
- Découpage par route via des imports dynamiques (`React.lazy()`, `import()`).
- Séparation stricte du bundle d'application et des bibliothèques tierces stables (*Vendor Chunk*) pour rentabiliser le cache navigateur.

### 5. État Essentiel vs État Dérivé (Essential vs Derived State)
> **Règle absolue** : Ne jamais stocker dans l'état (*State*) ce qui peut être calculé de manière déterministe à partir d'autres valeurs ou de propriétés existantes.
- ❌ Stocker `firstName`, `lastName` et `fullName` dans l'état (risque d'incohérence lors de la mise à jour).
- ✅ Stocker `firstName` et `lastName`, et calculer `const fullName = `${firstName} ${lastName}`;`.

### 6. Immutabilité & Le Pattern Reducer
- Les transitions d'état doivent être des fonctions pures : `(previousState, action) => newState`.
- L'immutabilité permet des comparaisons par référence ultra-rapides (`prevProps.user === nextProps.user`) évitant les cycles de re-rendus inutiles.

### 7. Vision Rayons-X de l'UI (X-Ray Vision UI)
Un développeur senior ne voit pas une maquette comme un assemblage de couleurs : il perçoit immédiatement :
- L'arbre hiérarchique de composants réutilisables.
- Le flux de données unidirectionnel (*Props down, Events up*).
- La frontière entre état local de formulaire et état global partagé.

### 8. L'Event Loop & l'Asynchronisme Navigateur
Compréhension stricte de la priorité d'exécution :
- **Call Stack** (Code synchrone en cours).
- **Microtask Queue** (`Promises`, `queueMicrotask`, `MutationObserver`) : Exécutée immédiatement après la tâche courante avant tout rafraîchissement d'écran.
- **Macrotask Queue** (`setTimeout`, `setInterval`, événements d'E/S, clics utilisateur).

### 9. Déport de Calculs : Web Workers & IndexedDB
- Pour les traitements intensifs (chiffrement, traitement d'images, parsing de fichiers géants), déporter le travail sur un **Web Worker** afin de ne jamais bloquer le thread principal UI (garantissant un INP optimal).
- Utiliser **IndexedDB** pour la persistance locale de données structurées volumineuses (plusieurs centaines de mégaoctets).

### 10. Sécurité Frontend Fondamentale
- **XSS (Cross-Site Scripting)** : Assainir systématiquement le HTML dynamique (interdiction de `dangerouslySetInnerHTML` non filtré) et imposer une politique de sécurité de contenu stricte (**Content-Security-Policy - CSP**).
- **CSRF (Cross-Site Request Forgery)** : Cookies de session configurés avec `SameSite=Lax` ou `Strict`, combinés à l'attribut `Secure` et `HttpOnly`.

---

## 2. Méthodologie d'Exploration d'une Grande Codebase

Lorsqu'un ingénieur senior aborde un projet complexe de plus de 100 000 lignes de code :

```mermaid
flowchart TD
    A["1. Repérer les Entrées UI (Routes & Pages)"] --> B["2. Isoler une Fonctionnalité Cible"]
    B --> C["3. Tracer le Flux de Données de Bout en Bout"]
    C --> D["4. Expérimenter dans un Bac à Sable Local"]
    D --> E["5. Valider les Frontières Architecturales"]
```

1. **Repérer les Routes et Points d'Entrée** : Commencer par inspecter le routeur de l'application (`App.tsx`, `router/`, dossier `app/`) pour lier les URLs aux composants racines.
2. **Tracer le Flux de Données Complet (Trace the Wire)** :  
   Prendre un bouton précis $\rightarrow$ identifier le gestionnaire d'événement (`onClick`) $\rightarrow$ suivre l'appel réseau $\rightarrow$ identifier la mise à jour du store/cache $\rightarrow$ vérifier la réaction du composant graphique.
3. **Le Bac à Sable Local (Break and Learn)** :  
   Ne pas hésiter à insérer des logs, modifier intentionnellement des retours de fonctions ou casser du code en local pour vérifier ses hypothèses de fonctionnement en direct.

---

## 3. Les Habitudes d'Écriture du Développeur Senior

1. **Finir complètement avant de passer à la suite (Definition of Done)** :  
   Ne pas laisser une tâche à "90 % terminée" avec des `TODO` non résolus. Écrire les tests, mettre à jour la documentation et nettoyer le code avant de changer de contexte.
2. **Automatiser les débats de style** :  
   Configurer des outils stricts (**ESLint, Oxlint, Prettier, Biome**) exécutés en pre-commit (Husky). Une revue de code ne doit **jamais** perdre de temps sur des questions de virgules ou d'indentation.
3. **Consigner les choix architecturaux (ADR - Architecture Decision Records)** :  
   Documenter le *Pourquoi* technique des choix structurants dans de courts fichiers Markdown (`docs/adr/0001-choix-de-zustand.md`).
4. **Refactoring d'Opportunité (Opportunistic Refactoring)** :  
   Ne jamais demander la création d'un ticket séparé de "Refactoring pur". Améliorer le code continuellement dans le cadre des tickets de fonctionnalités métier.
