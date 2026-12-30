# Catalogue des Références de l'AI Engineer

Ce dossier regroupe l'ensemble des connaissances techniques fondamentales, motifs d'architecture, équations économiques et protocoles de gouvernance.

---

## Sommaire des Guides de Référence

| Fichier | Sujet Clé | Quand le consulter ? |
| :--- | :--- | :--- |
| [`01_agentic_spectrum_and_patterns.md`](01_agentic_spectrum_and_patterns.md) | **Spectre & Motifs** : LLM vs Workflow vs Agent, les 5 motifs (Superviseur, Pipeline, Map-Reduce, Générateur/Évaluateur, Handoffs), State partagé/privé. | En phase de conception pour choisir le bon niveau d'autonomie et le motif d'orchestration. |
| [`02_harness_and_loop_engineering.md`](02_harness_and_loop_engineering.md) | **Harness & Boucle d'Agent** : Cycle ReAct, interception d'outils, prévention d'hallucinations d'observations, plafonds d'itérations, détection de boucles. | Pour concevoir l'environnement d'exécution hôte et fiabiliser la boucle ReAct. |
| [`03_context_engineering_and_memory.md`](03_context_engineering_and_memory.md) | **Contexte & Mémoire Long Terme** : Lost in the Middle, les 4 failure modes, mémoires sémantique (SQL), épisodique (Vecteurs) et procédurale (Markdown). | Pour structurer la persistance des données et éviter l'empoisonnement du contexte. |
| [`04_mcp_and_tool_governance.md`](04_mcp_and_tool_governance.md) | **Protocole MCP & Outils** : Standards MCP (Tools, Resources, Prompts), typage strict Zod/Pydantic, moindre privilège, HITL et sandboxing réseau. | Pour connecter des outils externes ou concevoir des serveurs MCP sécurisés. |
| [`05_rag_and_vector_architectures.md`](05_rag_and_vector_architectures.md) | **RAG Moderne & Recherche Hybride** : Limites du RAG naïf, BM25 + Vecteurs, Reranking par Cross-Encoder, chunking hiérarchique, comparatif BDD vectorielles. | Pour bâtir un moteur de recherche documentaire d'entreprise sans hallucination. |
| [`06_fine_tuning_vs_rag_vs_prompt.md`](06_fine_tuning_vs_rag_vs_prompt.md) | **Matrice d'Arbitrage** : Arbre de décision formel entre Prompting, Few-Shot, RAG et Fine-Tuning (LoRA/QLoRA), critères d'éligibilité. | Lors du choix de la méthode d'adaptation du modèle pour un cas d'usage précis. |
| [`07_token_economics_and_latency.md`](07_token_economics_and_latency.md) | **Économie & Latence** : Prefill vs Decode, Prompt Caching (remise de 90 % ou plus), pyramide de routage de modèles (Frontier vs Flash vs Regex), TTFT. | Pour maîtriser les coûts d'inférence et garantir des marges SaaS $> 80\%$. |
| [`08_evals_and_observability_flywheel.md`](08_evals_and_observability_flywheel.md) | **Evals & Observabilité** : Traces hiérarchiques, les 5 métriques clés, Golden Datasets, Invariants en code, LLM-as-a-Judge, Harness Flywheel. | Avant toute mise en production pour créer la suite de tests automatisée. |
