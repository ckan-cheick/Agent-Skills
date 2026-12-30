# AI Engineer Skill — Conception d'Architectures IA & Systèmes Agentiques

Ce skill transforme l'assistant en un **Senior AI Systems & Agentic Engineer**.

Il impose une **méthode rigoureuse centrée sur l'architecture avant le code** : brainstorming du cas d'usage, positionnement sur le spectre d'agentivité, conception détaillée des composants, modélisation visuelle interactive (style tableau blanc / écriture à la main), justification systématique de chaque choix technique ("Pourquoi ça et pas ça"), et comparaison d'alternatives chiffrées.

---

## Fondations & Références Théoriques

Ce skill couvre :
- **Spectre d'Agentivité** : Du LLM pur autorégressif au workflow déterministe et à l'agent ReAct autonome (Yao et al.).
- **Harness Engineering** : Interception d'actions, bac à sable étanche, prévention des hallucinations d'observations et gestion des défaillances.
- **Context Engineering & Mémoire** : Atténuation du *Lost in the Middle*, prévention des 4 failure modes (*Context Poisoning, Distraction, Confusion, Clash*), et architecture tripartite de mémoire (Sémantique SQL, Épisodique vectorielle, Procédurale).
- **Protocole MCP (Anthropic)** : Architecture Client/Serveur, typage strict Zod/Pydantic, principe du moindre privilège et points d'arrêt Human-in-the-Loop (HITL).
- **RAG Moderne & Recherche Hybride** : Dépassement du RAG naïf via BM25 + Vecteurs denses, fusion RRF, réordonnancement par Cross-Encoder (Cohere/BGE), et chunking hiérarchique.
- **Économie des Tokens & Cascading** : Prefill vs Decode, Prompt Caching (90 % ou plus d'économie sur les tokens en cache), et routage pyramidal (Frontier vs Flash vs Regex).
- **Observabilité & Volant d'Inertie des Evals** : Traces hiérarchiques, métriques clés (TTFT, CPTC), Golden Benchmark, invariants déterministes et LLM-as-a-Judge.

---

## Le Tableau Blanc Interactif (Style Écriture à la Main)

Le skill inclut une page interactive : [`assets/interactive-handdrawn-board.html`](assets/interactive-handdrawn-board.html).

Ce fichier HTML/JS autonome offre :
- Une esthétique **tableau blanc / croquis fait main** (polices manuscrites, bordures esquissées, grille de papier millimétré, mode clair/sombre).
- Des **nœuds interactifs cliquables** représentant chaque brique de l'architecture (Guardrails, Routeur, LLM Brain, Mémoire SQL/Vecteurs, Outils MCP, Evals).
- Un **inspecteur latéral complet** affichant pour chaque bloc :
  - *Le rôle du composant*
  - *Pourquoi ce choix précis ("Pourquoi ça et pas ça")*
  - *Les alternatives analysées et pourquoi elles ont été rejetées*
  - *L'estimation de la latence (ms) et du coût par token ($)*
  - *Les garde-fous et risques de dérive*
- Un **sélecteur de topologies** (Workflow Séquentiel vs Agent ReAct Solo vs Multi-Agents Hiérarchique).

---

## Structure du Skill

```
ai-engineer/
├── SKILL.md                                 # Orchestrateur principal & directives opérationnelles
├── README.md                                # Présentation et guide du skill
├── assets/
│   └── interactive-handdrawn-board.html     # Tableau blanc interactif style "écriture à la main"
├── checklists/
│   ├── ai-architecture-review-gate.md       # 10 critères éliminatoires pré-code
│   └── security-and-evals-readiness.md      # Scorecard sécurité, guardrails, HITL et observabilité
├── reference/
│   ├── catalog.md                           # Index et guide des 8 modules théoriques
│   ├── 01_agentic_spectrum_and_patterns.md  # Spectre d'agentivité, 5 motifs d'orchestration
│   ├── 02_harness_and_loop_engineering.md   # Boucle ReAct, interception, plafonds d'itérations
│   ├── 03_context_engineering_and_memory.md # Lost in the Middle, 4 failure modes, mémoire tripartite
│   ├── 04_mcp_and_tool_governance.md        # Protocole MCP, sandboxing, moindre privilège, HITL
│   ├── 05_rag_and_vector_architectures.md   # RAG hybride BM25 + Vecteurs, Reranking, BDD vectorielles
│   ├── 06_fine_tuning_vs_rag_vs_prompt.md   # Matrice d'arbitrage Prompt vs Few-Shot vs RAG vs LoRA
│   ├── 07_token_economics_and_latency.md    # Prefill/Decode, Prompt Caching, cascade de modèles
│   └── 08_evals_and_observability_flywheel.md # Traces, Golden Dataset, LLM-as-a-Judge, Flywheel
└── templates/
    ├── architecture-blueprint-template.md   # Blueprint officiel d'architecture système IA
    └── trade-offs-and-alternatives-matrix.md # Matrice d'arbitrage comparatif des options
```

---

## Utilisation Rapide

Invoquez le skill dans vos sessions de travail :
- `"Aide-moi à concevoir un système IA pour [cas d'usage] avec ai-engineer"`
- `"Ne code rien pour l'instant : fais d'abord l'architecture détaillée et explique les choix"`
- `"Génère le tableau blanc interactif style écriture à la main pour cette architecture"`
- `"Quelles sont les alternatives à cette architecture et pourquoi celle-ci est meilleure ?"`
- `"Passe cette architecture au crible de la grille de revue pré-code"`
