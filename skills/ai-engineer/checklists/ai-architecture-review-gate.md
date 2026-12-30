# Grille d'Évaluation d'Architecture IA (AI Architecture Review Gate)

> **MANDAT DU SKILL AI-ENGINEER** : Il est formellement interdit d'écrire la moindre ligne de code applicatif tant que cette grille n'a pas été validée. Construire un système IA sur une architecture floue conduit inévitablement à des hallucinations critiques, des dérives de coûts et des failles de sécurité.

---

## Les 10 Points de Contrôle Pré-Code Obligatoires

Pour chaque critère, cochez `OUI` ou `NON`. Un seul `NON` impose de retravailler l'architecture.

| # | Critère de Contrôle Architectural | Statut | Justification Obligatoire ("Pourquoi ça et pas ça") |
| :---: | :--- | :---: | :--- |
| **1** | **Filtre de Nécessité IA** : A-t-on prouvé qu'un algorithme déterministe, des regex ou une requête SQL ne peuvent pas résoudre ce problème ? | [ ] OUI<br>[ ] NON | Démontrer la variabilité non-structurée indispensable. |
| **2** | **Positionnement sur le Spectre** : Le niveau d'autonomie (LLM Pur vs Workflow vs Agent ReAct vs Multi-Agents) est-il formellement justifié ? | [ ] OUI<br>[ ] NON | Pourquoi un niveau supérieur est requis vs le risque de dérive. |
| **3** | **Budget de Latence & TTFT** : Le Time To First Token (TTFT) est-il calibré pour rester sous les 400 ms (via streaming SSE) ? | [ ] OUI<br>[ ] NON | Décomposition du temps d'inférence et d'outils. |
| **4** | **Plafond Financier par Tâche (CPTC)** : Un coût unitaire maximal est-il fixé (ex: < 0.02 $ / tâche) avec arrêt d'urgence ? | [ ] OUI<br>[ ] NON | Modèle de routage hiérarchique (Frontier vs Flash vs Regex). |
| **5** | **Architecture de Contexte & Offloading** : Les retours d'outils massifs sont-ils déchargés hors de la fenêtre d'attention pour éviter le *Context Rot* ? | [ ] OUI<br>[ ] NON | Stratégie d'offloading sur disque / S3 et lazy-loading. |
| **6** | **Persistance Tripartite Définie** : La séparation entre Mémoire Sémantique (SQL), Épisodique (Vecteurs) et Procédurale (Markdown) est-elle actée ? | [ ] OUI<br>[ ] NON | Schéma BDD pour les faits et magasin vectoriel pour l'historique. |
| **7** | **Gouvernance MCP & Moindre Privilège** : Les outils sont-ils strictement typés (JSON Schema / Zod) et isolés dans une sandbox étanche ? | [ ] OUI<br>[ ] NON | Schémas d'outils et politique réseau (Egress filtering). |
| **8** | **Points d'Arrêt Human-in-the-Loop (HITL)** : Les actions financières, suppressions ou envois externes critiques exigent-elles une validation humaine explicite ? | [ ] OUI<br>[ ] NON | Liste des points d'interruption dans le graphe d'exécution. |
| **9** | **Plafond d'Itérations & Stagnation** : Le Harness dispose-t-il d'un `max_iterations` borné et d'un détecteur d'appels redondants ? | [ ] OUI<br>[ ] NON | Protection formelle contre les boucles infinies de retry. |
| **10**| **Jeu de Référence (Golden Benchmark)** : Dispose-t-on d'au moins 20 cas de test réels avec cas limites pour mesurer la qualité via LLM-as-a-Judge ? | [ ] OUI<br>[ ] NON | Fichier de benchmark de référence prêt pour la CI. |

---

## Décision d'Architecture

```
[ ] ARCHITECTURE APPROUVÉE (10/10 OUI) ──► Autorisation de passer à la phase de développement.
[ ] ARCHITECTURE REJETÉE (< 10 OUI)    ──► STOP CODE. Ajuster le blueprint et les alternatives.
```
