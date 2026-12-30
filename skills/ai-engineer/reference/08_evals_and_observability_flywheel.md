# 08. Observabilité, Évaluations (*Evals*) & Le Volant d'Inertie (*Flywheel*)

> *"On ne peut pas améliorer ce qu'on ne mesure pas, et on ne peut pas mettre en production un agent IA sans un banc d'évaluations automatisé capable de détecter les régressions à chaque changement de prompt ou de modèle."*

---

## 1. Observabilité : Anatomie d'une Trace d'Agent

Dans le logiciel déterministe, les logs textuels traditionnels suffisent. Dans un système agentique, le flux d'exécution est un **arbre de spans hiérarchiques** :

```
[ TRACE : Demande utilisateur "Résilier abonnement et rembourser" ]
 ├── [ SPAN 1 : Agent Superviseur Inférence ] (TTFT: 240ms, Tokens: 450, Modèle: Haiku 5.5)
 │    └── Décision : Appel de l'outil `lookup_user_account`
 ├── [ SPAN 2 : Outil SQL Exécution ] (Durée: 35ms, Statut: 200 OK)
 │    └── Données retournées : ID Client, Plan Annuel, Date d'inscription
 ├── [ SPAN 3 : Agent Superviseur Inférence ] (TTFT: 190ms, Tokens: 620)
 │    └── Décision : Appel de l'outil `calculate_refund_prorata`
 ├── [ SPAN 4 : Code Local Exécution ] (Durée: 2ms)
 ├── [ SPAN 5 : Checkpoint Human-in-the-Loop ] (Durée: 14s, Validé par Opérateur)
 └── [ SPAN 6 : Outil Stripe Exécution ] (Durée: 180ms, Statut: Refunded)
```

### Les 5 Métriques Indispensables à Surveiller en Production :
1. **Tokens par Requête & Coût Cumulé** : Détection des requêtes anomalies (ex: boucle infinie coûtant 2 $ sur une tâche triviale).
2. **Nombre d'Appels d'Outils par Tour** : Ratio d'efficacité (si un agent fait plus de 6 appels d'outils pour répondre, la consigne est ambiguë).
3. **Décomposition de la Latence** : Temps passé en calcul LLM pur vs temps d'attente réseau/BDD des outils tiers.
4. **Taux de Bouclage d'Erreur (*Retry Loops*)** : Fréquence à laquelle un outil échoue et force le modèle à réitérer.
5. **Taux de Dégradation / Intervention Humaine** : Proportion de sessions nécessitant une reprise manuelle.

---

## 2. Architecture des Évaluations (*Evals*)

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. LE JEU DE DONNÉES D'OR (Golden Dataset)                             │
│    • 50 à 200 cas réels représentatifs des cas limites (Edge Cases)    │
│    • Entrée utilisateur + Historique + Résultat idéal attendu          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 2. VÉRIFICATION DES INVARIANTS STRUCTURELS (Code Déterministe)         │
│    • "L'outil de vérification d'identité a-t-il été appelé avant l'action?"│
│    • "Le format de sortie est-il conforme au schéma JSON strict ?"     │
│    • "Aucune donnée de carte bancaire (PAN) ne figure-t-elle dans le log?"│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 3. LLM-AS-A-JUDGE (Évaluation Sémantique Qualifiée)                    │
│    • Un modèle de pointe (ex : Claude Opus 5.6) note la réponse       │
│      sur une grille critériée de 1 à 5 :                              │
│      - Exactitude factuelle par rapport aux documents fournis          │
│      - Clarté, ton et concision                                       │
│      - Absence d'instructions détournées (Jailbreak / Injection)       │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Le Volant d'Inertie du Harness (*The Harness Engineering Flywheel*)

L'amélioration continue d'un agent de production ne se fait pas par intuition au doigt mouillé, mais par un cycle itératif vertueux :

```
           ┌──────────────────────────────────────────────┐
           │ 1. Production : Détection d'Échec Réel       │
           │    (L'agent se trompe ou boucle anormalement)│
           └──────────────────────┬───────────────────────┘
                                  │
                                  ▼
           ┌──────────────────────────────────────────────┐
           │ 2. Extraction & Isolation de la Trace        │
           │    (Transformer le bug en cas de test JSON)  │
           └──────────────────────┬───────────────────────┘
                                  │
                                  ▼
           ┌──────────────────────────────────────────────┐
           │ 3. Enrichissement du Golden Benchmark        │
           │    (Le cas de test rejoint la suite de CI)   │
           └──────────────────────┬───────────────────────┘
                                  │
                                  ▼
           ┌──────────────────────────────────────────────┐
           │ 4. Raffinement du Harness ou du Prompt       │
           │    (Ajuster l'outil, le schéma ou la règle)  │
           └──────────────────────┬───────────────────────┘
                                  │
                                  ▼
           ┌──────────────────────────────────────────────┐
           │ 5. Validation Automatique de Non-Régression  │
           │    (Score global maintenu >= 98% ──► Déployer)│
           └──────────────────────────────────────────────┘
```
