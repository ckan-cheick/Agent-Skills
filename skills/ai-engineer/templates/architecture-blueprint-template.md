# Blueprint d'Architecture Système IA — [Nom du Système / Cas d'Usage]

> **Architecte IA** : [Nom / Équipe]  
> **Date** : [AAAA-MM-JJ] | **Statut** : [ ] En Brainstorming | [ ] Architecture Validée (Prêt pour Spécification) | [ ] En Évaluation  
> **Niveau sur le Spectre d'Agentivité** : [ ] LLM Pur | [ ] Workflow Déterministe | [ ] Agent Solo ReAct | [ ] Multi-Agents Orchestrés

---

## 1. Contexte, Problème & Objectif Système

### Description du Besoin
- `[Détailler ce que le système doit accomplir et pour qui]`.

### Pourquoi l'IA est-elle strictement requise ? (Filtre de Nécessité)
- Pourquoi ce problème ne peut-il **PAS** être résolu par un simple script déterministe ou une BDD classique ?
- `[Justification : Variabilité du langage naturel, extraction non-structurée, planification sous incertitude]`.

---

## 2. Choix d'Architecture Fondamentaux & Justifications ("Pourquoi ça et pas ça")

### A. Positionnement sur le Spectre d'Agentivité
- **Choix Retenu** : `[ex: Workflow Déterministe avec 2 appels d'outils ciblés, PAS d'agent autonome]`.
- **Raisonnement Fondé** : `[Pourquoi ce choix ? ex: Le parcours utilisateur est prévisible à 90%. Une boucle ReAct libre multiplierait les coûts par 5 avec un risque d'hallucination inacceptable]`.
- **Alternatives Rejetées** :
  - *Alternative A (Agent Autonome ReAct)* : Rejetée en raison du temps de réponse trop imprévisible (> 8s) pour un parcours temps réel.
  - *Alternative B (Prompt unique sans outils)* : Rejetée car le modèle hallucine sur les soldes comptables récents.

### B. Choix des Modèles & Stratégie de Routage
- **Modèle de Réflexion / Raisonnement Lourd** : `[ex: Claude Opus 5.6 / GPT-6.3 Astra]` pour `[Étape critique : Arbitrage et validation finale]`.
- **Modèle Rapide / Extraction & Triage** : `[ex: Claude Haiku 5.5 / GPT-6 Luna / Gemini 3.5 Flash-Lite]` pour `[Classification des intentions et parsing JSON]`.
- **Justification Économique** : `[Divise le coût moyen par tâche par 4x en conservant une exactitude de 99%]`.

---

## 3. Topologie du Système & Flux de Données

```
                       ┌───────────────────────────────┐
                       │      ENTRÉE UTILISATEUR       │
                       └───────────────┬───────────────┘
                                       │
                                       ▼
                       ┌───────────────────────────────┐
                       │    GUARDRAIL D'ENTRÉE (L1)    │
                       │ (Détection Injection & Scope) │
                       └───────────────┬───────────────┘
                                       │
                                       ▼
                       ┌───────────────────────────────┐
                       │    ORCHESTRATEUR / ROUTEUR    │
                       │   (Classification d'Intention)│
                       └───────┬───────────────┬───────┘
                               │               │
            Branche Requête Simple             │ Branche Complexe
                               │               ▼
                               │   ┌───────────────────────────┐
                               │   │      BOUCLE D'AGENT       │
                               │   │  (Harness + Outils MCP)   │
                               │   └───────────┬───────────────┘
                               │               │
                               ▼               ▼
                       ┌───────────────────────────────┐
                       │    GUARDRAIL DE SORTIE (L2)   │
                       │  (Fuite PII, Invariants JSON) │
                       └───────────────┬───────────────┘
                                       │
                                       ▼
                       ┌───────────────────────────────┐
                       │       RÉPONSE FINALE          │
                       └───────────────────────────────┘
```

---

## 4. Architecture de Contexte & Mémoire

### A. Mémoire de Travail (Fenêtre de Contexte)
- **Taille cible de contexte par tour** : `[ex: < 8 000 tokens pour préserver l'attention et le TTFT]`.
- **Stratégie d'Offloading** : Les retours d'outils volumineux sont tronqués ou écrits dans `tmp/` avec référence de chemin.
- **Divulgation Progressive** : Les outils sont lazy-loadés par catégories.

### B. Mémoire Long Terme
- **Mémoire Sémantique (Faits & Profil)** : `[PostgreSQL / Supabase]` pour stocker les attributs fixes.
- **Mémoire Épisodique (Historique)** : `[pgvector / Qdrant]` avec embeddings `[text-embedding-3-small]` pour retrouver les échanges passés similaires.
- **Mémoire Procédurale (Savoir-faire)** : Fichiers markdown d'instructions chargés à la demande.

---

## 5. Spécifications des Outils & Intégrations MCP

| Ovil / Fonction | Serveur MCP / Fournisseur | Type d'Action | Niveau de Risque | Contrôle de Sécurité |
| :--- | :--- | :--- | :--- | :--- |
| `search_knowledge_base` | Serveur RAG Interne | Lecture seule | Faible | Exécution autonome |
| `draft_invoice` | Serveur ERP Comptable | Écriture brouillon | Moyen | Validation schéma Zod |
| `charge_credit_card` | Serveur Stripe Payments | Écriture financière| **Critique** | **Point d'arrêt HITL obligatoire** |

---

## 6. Économie des Tokens, Latence & Budgets

- **Budget Cible de Latence** :
  - Time To First Token (TTFT) : $< 400\text{ ms}$ via streaming SSE.
  - Durée totale de la tâche : $< 3.5\text{ s}$ en cas nominal.
- **Budget Financier par Session (CPTC)** :
  - Coût moyen estimé : `[ex: 0.015 $ par session]`.
  - Plafond maximal d'arrêt d'urgence : `[ex: 0.10 $ par session]`.
- **Prompt Caching** : Préfixes d'instructions système et schémas d'outils configurés avec les en-têtes de cache pour économiser 85% du coût d'input.

---

## 7. Plan d'Évaluations (*Evals*) & Observabilité

- **Banc d'Évaluation de Référence (Golden Dataset)** : `[ex: 100 cas de tests réels couvrant 20 cas limites]`.
- **Tests d'Invariants Déterministes** :
  - [ ] Les schémas JSON sont validés sans exception de typage.
  - [ ] Aucun secret ni PII (email, numéro de carte) n'apparaît dans les logs de sortie.
  - [ ] Les outils critiques ne sont jamais exécutés sans confirmation humaine.
- **LLM-as-a-Judge** : Évaluation automatique hebdomadaire avec un modèle de pointe (ex : Claude Opus 5.6) sur les critères de pertinence (1 à 5) et d'exactitude factuelle.
- **Traçabilité** : Instrumenté avec `[LangSmith / OpenTelemetry / Phoenix]` pour capturer 100% des trajectoires.
