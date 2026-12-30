# 01. Spectre d'Agentivité & Motifs d'Orchestration

> *"Le plus grand piège de l'ingénieur IA en 2026 est de déployer un essaim d'agents autonomes probabilistes là où un workflow déterministe de 15 lignes de Python résoudrait le problème avec 100% de fiabilité et 10 fois moins de coûts."*

---

## 1. Le Spectre d'Agentivité (*The Agentic Spectrum*)

L'autonomie n'est pas un choix binaire (tout ou rien) : c'est un spectre d'arbitrage entre **flexibilité** et **prévisibilité**.

```
    FAIBLE AUTONOMIE ◄────────────────────────────────────────► FORTE AUTONOMIE
    (Déterministe & Stable)                                   (Dynamique & Probabiliste)

┌───────────────────────┬───────────────────────────┬───────────────────────────┐
│ 1. LLM Pur            │ 2. Workflow Séquentiel    │ 3. Agent IA Autonome      │
├───────────────────────┼───────────────────────────┼───────────────────────────┤
│ Question ──► Réponse  │ Le code contrôle le flux. │ Le LLM contrôle le flux.  │
│ Stateless.            │ Embranchements `if/else`. │ Boucle ReAct dynamique.   │
│ Zéro outil externe.   │ LLM appelé sur des étapes │ Décide des étapes, outils │
│                       │ précises d'extraction.    │ et conditions d'arrêt.    │
├───────────────────────┼───────────────────────────┼───────────────────────────┤
│ Prédictibilité : 100% │ Prédictibilité : ~95%     │ Prédictibilité : ~70-85%  │
│ Coût : Minimal ($)    │ Coût : Fixe & Maîtrisé    │ Coût : Variable ($$$)     │
│ Débogage : Trivial    │ Débogage : Simple         │ Débogage : Par Tracing    │
└───────────────────────┴───────────────────────────┴───────────────────────────┘
```

### La Règle d'Or de l'AI Engineer :
> **Ne montez dans le spectre d'agentivité que lorsque l'espace des chemins possibles est trop vaste pour être codé par des règles logiques explicites.**

---

## 2. Les 5 Motifs Majeurs d'Orchestration

```
1. ORCHESTRATEUR / SUPERVISEUR           2. PIPELINE SÉQUENTIEL
        [Superviseur]                     [Agent A] ──► [Agent B] ──► [Agent C]
       /      |      \                   (Planifier)    (Exécuter)    (Revoir)
      ▼       ▼       ▼
  [Agent1] [Agent2] [Agent3]

3. MAP-REDUCE DYNAMIQUE                   4. GÉNÉRATEUR / ÉVALUATEUR
     [Planificateur]                             ┌───────────────────┐
      /      |      \                            ▼                   │
  [Worker] [Worker] [Worker]               [Générateur] ───► [Évaluateur]
      \      |      /
     [Agrégateur / Reducer]

5. HANDOFFS & SWARM
  [Agent Accueil] ─── Transfert ───► [Agent Facturation] ─── Transfert ───► [Agent Clôture]
```

### Comparatif Stratégique des Motifs :

| Motif | Cas d'Usage Idéal | Avantage Majeur | Risque & Vigilance |
| :--- | :--- | :--- | :--- |
| **1. Superviseur** | Requêtes complexes avec sous-problèmes hétérogènes (ex: Assistant d'entreprise). | Isolation du contexte : chaque sous-agent a ses propres outils sans pollution. | Goulot d'étranglement sur le superviseur ; surcoût en tokens de coordination. |
| **2. Pipeline** | Processus métier rigides et traçables (ex: Génération d'article, audit de PR). | Simplicité, déterminisme et facilité de mise en cache. | Rigidité : si une étape amont produit un déchet, toute la chaîne est corrompue. |
| **3. Map-Reduce** | Traitement massif de données indépendantes (ex: Analyser 50 rapports financiers). | Parallélisation massive (temps de réponse divisé par $N$). | Coût d'agrégation élevé ; saturation des quotas de tokens par minute (TPM). |
| **4. Générateur / Évaluateur** | Tâches à haut risque nécessitant zéro hallucination (Code, Contrat légal). | Vérification objective sans biais de confirmation (contexte d'évaluation vierge). | Risque de boucle infinie de rejet si le critère d'acceptation est trop strict. |
| **5. Handoffs** | Parcours d'assistance conversationnelle multi-domaines (Support client). | Expérience utilisateur fluide et contextuelle. | Perte de traçabilité globale si les handoffs se multiplient. |

---

## 3. Gestion d'État : State Partagé vs State Privé

Dans une architecture multi-agents propre, la séparation des états est vitale pour éviter le phénomène de **Context Poisoning** :

```
┌────────────────────────────────────────────────────────────────────────┐
│ STATE PARTAGÉ (Global Context - Persistant pour la session)            │
│ • Objectif utilisateur vérifié                                         │
│ • Données d'identité et contraintes métier                             │
│ • Livrables finaux validés                                             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Délégation avec Brief épuré
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ STATE PRIVÉ (Local Scratchpad - Détruit après exécution)               │
│ • 15 appels d'outils intermédiaires (logs bruts de 500 lignes)         │
│ • Essais infructueux et retours d'erreurs temporaires                  │
│ • Réflexion intermédiaire (Chain of Thought interne)                   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Renvoi du rapport condensé
                                    ▼
        Mise à jour du STATE PARTAGÉ (Zéro pollution résiduelle)
```

### Le Concept de Superstep (Barrière de Synchronisation) :
Lors d'exécutions parallèles (Map-Reduce), les branches ne doivent jamais modifier le State Partagé de manière concurrente non-coordonnée. Le système utilise un **Superstep** : tous les workers finissent leur cycle local, puis le Réducteur applique les modifications de manière atomique.
