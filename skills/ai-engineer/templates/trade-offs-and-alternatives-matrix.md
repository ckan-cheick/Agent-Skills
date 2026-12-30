# Matrice d'Arbitrage des Alternatives & Compromis (Trade-Offs)

> Utilisez cette grille pour comparer systématiquement 2 à 3 architectures concurrentes avant de valider un choix technique. Elle formalise le **"Pourquoi ça et pas ça"**.

---

## 1. Tableau Comparatif des Options d'Architecture

| Dimension d'Évaluation | Option A : Workflow Séquentiel Déterministe | Option B : Agent Solo ReAct avec Outils | Option C : Système Multi-Agents Orchestré |
| :--- | :--- | :--- | :--- |
| **Description Sommaire** | Pipeline de code rigide appelant le LLM sur 2 étapes clés. | Un seul agent ReAct boucle sur une liste de 12 outils. | Un Superviseur distribue le travail à 3 sous-agents spécialisés. |
| **Niveau d'Autonomie** | Faible (Chemin entièrement prévisible). | Moyen (Choix dynamique des outils). | Élevé (Planification et sous-délégation). |
| **Fiabilité & Déterminisme** | **98% - 100%** (Zéro risque de boucle infinie). | **75% - 85%** (Risque d'appels d'outils redondants). | **80% - 90%** (Si superviseur bien cadré). |
| **Latence Moyenne (p95)** | **Rapide** : 800 ms à 1.5 s. | **Variable** : 3 s à 8 s selon le nombre de tours. | **Lourde** : 5 s à 15 s (coordination multi-niveaux). |
| **Coût par Tâche (CPTC)** | **Minimal** : ~0.003 $ (modèle léger ciblé). | **Moyen** : ~0.025 $ (contexte qui s'accumule). | **Élevé** : ~0.080 $ (multiplication des contextes). |
| **Complexité de Débogage** | Trivial (Stack traces Python/TS classiques). | Moyen (Nécessite tracing de session). | Complexe (Arbres de traces multi-agents). |
| **Modes de Défaillance** | Échec d'API tiers uniquement. | *Context Distraction*, sélection d'outil erronée. | *Context Clash*, désynchronisation d'état partagé. |

---

## 2. Analyse Approfondie des Compromis (Trade-Off Rationale)

### Option Retenue : `[ex: Option A - Workflow Séquentiel]`

#### Pourquoi elle l'emporte :
1. **Raison Métier N°1** : `[ex: Le besoin client exige un temps de réponse < 2 secondes et une fiabilité absolue sur le calcul des prix]`.
2. **Raison Économique N°2** : `[ex: Le modèle économique du produit impose un coût unitaire < 0.01 $ par action utilisateur pour préserver nos marges]`.
3. **Raison Opérationnelle N°3** : `[ex: 95% des demandes suivent exactement les mêmes 3 étapes de traitement]`.

#### Pourquoi les alternatives ont été écartées :
- **L'Option B (Agent Solo)** a été écartée car : `[ex: L'évaluation sur 50 cas tests a montré 14% d'hallucinations d'arguments sur les outils financiers et une latence moyenne de 6,2 secondes inacceptable pour l'UI]`.
- **L'Option C (Multi-Agents)** a été écartée car : `[ex: Sur-ingénierie flagrante. Introduire 3 agents indépendants multiplierait les coûts par 8 sans apporter de valeur fonctionnelle supplémentaire pour cette phase du produit]`.

---

## 3. Plan de Réévaluation (Quand changerons-nous d'avis ?)

Nous reconsidérerons l'architecture retenue si l'un de ces seuils est franchi :
- [ ] Le taux de cas d'usage non prévisibles dépasse **20% du volume total**.
- [ ] Le modèle économique évolue vers une tarification premium justifiant un coût d'inférence supérieur.
- [ ] La vitesse d'inférence des modèles frontier est divisée par 3 avec une tarification au dixième de centime.
