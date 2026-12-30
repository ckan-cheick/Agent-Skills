# 06. Économie des Produits IA, Évaluations & Ingénierie AI-Native (2026)

> *"Un simple wrapper d'API LLM sans boucle de feedback propriétaire ni évaluation continue n'est pas un produit pérenne : c'est une démo fragile vouée à être commoditisée en 6 mois."*

---

## 1. Ce que fait Réellement un AI Product Engineer en 2026

D'après les retours d'expérience de l'industrie, le travail d'un AI Product Engineer a radicalement muté :

```
                  ┌─────────────────────────────────────────┐
                  │ 1. ÉVALS & JEUX DE DONNÉES DE VÉRITÉ    │
                  │    (Constituer le banc de test d'or)    │
                  └────────────────────┬────────────────────┘
                                       │
                  ┌────────────────────▼────────────────────┐
                  │ 2. ARBITRAGE MODÈLE x LATENCE x COÛT    │
                  │    (Frontier vs Small Model vs Caching) │
                  └────────────────────┬────────────────────┘
                                       │
                  ┌────────────────────▼────────────────────┐
                  │ 3. CONCEPTION UX DU FLUX DE DONNÉES     │
                  │    (Streaming, Optimistic UI, Tool Use) │
                  └────────────────────┬────────────────────┘
                                       │
                  ┌────────────────────▼────────────────────┐
                  │ 4. GESTION DU NON-DÉTERMINISME          │
                  │    (Structured Outputs, Guardrails, Fallback)
                  └─────────────────────────────────────────┘
```

---

## 2. L'Économie des Jetons (*Unit Economics of Tokens*)

L'erreur mortelle des débutants est d'appeler le modèle de frontière le plus puissant et le plus cher (ex: GPT-6.3 Astra, Claude Opus 5.6, Gemini Carbon) pour des tâches triviales de classification ou d'extraction.

### La Pyramide de Routage Économique :
```
          ▲
         / \     Modèle Frontier (Complex Reasoning, Synthèse critique)
        /   \    Coût : 4 à 8 $ (input), 20 à 40 $ (output) / million de tokens | Latence : 2-5 s
       /─────\
      /       \   Modèles Légers / Spécialisés (Claude Haiku 5.5, GPT-6 Luna, Gemini 3.5 Flash-Lite)
     /         \  Coût : 0,10 à 0,30 $ (input), 0,50 à 2,50 $ (output) / million de tokens | Latence : < 400 ms
    /───────────\
   /             \ Heuristiques Locales, Regex, Embeddings & Semantic Cache
  /               \ Coût : ~0.00 $ | Latence : < 10 ms
```

Prix relevés le 30 décembre 2026, à vérifier chez chaque fournisseur avant tout calcul.

### Règles d'Or Économiques :
1. **Cache sémantique et Prompt Caching** : Ne jamais repayer pour un préfixe d'instructions système identique.
2. **Extraction typée** : Utiliser impérativement des *Structured Outputs* (schémas JSON rigides) pour éviter le gaspillage de tokens explicatifs bavards.
3. **Budget par appel utilisateur** : Fixer un plafond strict de coût par session utilisateur pour garantir une marge brute logicielle supérieure à 80%.

---

## 3. Les Évaluations (*Evals*) : Les Nouveaux Tests Unitaires de l'IA

Dans le logiciel classique, `assert add(2, 2) == 4` est déterministe. Dans un produit IA, la même invite peut donner 10 réponses subtilement différentes.

### L'Architecture d'un Système d'Evals :
- **Le Golden Dataset** : 50 à 200 exemples réels d'entrées utilisateurs associées au résultat idéal attendu (annoté par des experts du domaine).
- **LLM-as-a-Judge** : Un modèle puissant évalue la réponse générée selon une grille critériée :
  - *Factualité / Hallucination* : Les faits sont-ils rigoureusement ancrés dans le contexte fourni ?
  - *Complétude* : La réponse couvre-t-elle l'ensemble des contraintes ?
  - *Concision & Ton* : Le format respecte-t-il la charte produit ?
- **Règle de Régression Continue** : Avant chaque modification de prompt ou changement de modèle, lancer la suite d'evals. Si le score global baisse de plus de 2%, le déploiement est bloqué.

---

## 4. Les Patterns UX Obligatoires pour l'IA

### A. Le Streaming Immédiat avec Feedback Visuel
- L'attente d'une réponse de 4 secondes avec un spinner immobile génère 40% d'abandons.
- Utiliser le *Server-Sent Events (SSE)* pour faire apparaître les premiers mots en moins de 300 ms (*Time To First Token - TTFT*).

### B. L'Interface Optimiste et Dégradée
- Lorsque le modèle appelle un outil externe, afficher immédiatement à l'utilisateur ce qui se passe : *"Recherche des factures du trimestre..."* plutôt qu'un silence anxiogène.
- Si le fournisseur d'API subit un pic de latence ou une erreur 503 : basculer immédiatement et silencieusement sur un modèle de secours (*fallback tier*).

### C. La Transparence et l'Édition Facile
- L'utilisateur doit toujours pouvoir corriger, modifier ou annuler une action suggérée par l'IA en 1 clic.
- Éviter le piège de la "boîte noire magique" : donner le contrôle final à l'humain.
