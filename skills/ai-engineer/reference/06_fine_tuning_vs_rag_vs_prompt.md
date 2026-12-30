# 06. Matrice d'Arbitrage : Prompt vs RAG vs Fine-Tuning

> *"Le Fine-Tuning sert à apprendre la FORME (style, ton, syntaxe, concision), tandis que le RAG sert à apporter le FOND (faits récents, données privées, citations vérifiables). Utiliser le Fine-Tuning pour mémoriser des faits d'entreprise est une faute d'ingénierie majeure."*

---

## 1. L'Arbre de Décision Technologique

```
                    Voulez-vous intégrer une nouvelle capacité ?
                                        │
                                        ▼
             ┌─────────────────────────────────────────────────────┐
             │ L'information ou la compétence nécessite-t-elle     │
             │ des faits récents, dynamiques ou vérifiables ?      │
             └──────────────────────────┬──────────────────────────┘
                                        │
                         OUI ───────────┴─────────── NON
                          │                           │
                          ▼                           ▼
        ┌───────────────────────────────────┐   ┌───────────────────────────────────┐
        │        UTILISER LE RAG            │   │ Le modèle échoue-t-il malgré des  │
        │ • Données privées d'entreprise    │   │ prompts clairs et du Few-Shot ?   │
        │ • Règlements soumis à mise à jour │   └─────────────────┬─────────────────┘
        │ • Besoin de citer la source exacte│                     │
        └───────────────────────────────────┘      NON ───────────┴─────────── OUI
                                                    │                           │
                                                    ▼                           ▼
                                  ┌───────────────────────────┐   ┌───────────────────────────┐
                                  │    PROMPT & FEW-SHOT      │   │     FINE-TUNING (LoRA)    │
                                  │ • Instructions précises   │   │ • Réduire la latence/coût │
                                  │ • Schéma JSON Zod/Pydantic│   │ • Syntaxe ésotérique      │
                                  │ • 3 à 5 exemples concrets │   │ • Ton/Style très spécifique│
                                  └───────────────────────────┘   └───────────────────────────┘
```

---

## 2. Tableau Comparatif des 4 Approches

| Dimension | Prompt Engineering | In-Context Learning (Few-Shot) | RAG (Retrieval-Augmented) | Fine-Tuning (PEFT / LoRA) |
| :--- | :--- | :--- | :--- | :--- |
| **Objectif Principal** | Guider le comportement général. | Illustrer le format de sortie attendu. | Injecter des données factuelles externes. | Modifier le comportement intrinsèque et la syntaxe. |
| **Mise à Jour des Connaissances** | Impossible (figé dans le LLM). | Limité à la taille du prompt. | **Immédiate** (mise à jour de la BDD). | Coûteuse (réentraînement nécessaire). |
| **Risque d'Hallucination** | Moyen à élevé. | Faible sur le format. | **Très faible** (ancré dans le contexte extrait). | Élevé si utilisé pour des faits. |
| **Coût d'Ingénierie Initial** | Heures ($). | Heures ($). | Jours ($$). | Semaines ($$$$). |
| **Coût par Inférence** | Faible. | Plus élevé (tokens d'exemples répétés). | Élevé (tokens de chunks injectés). | **Très faible** (prompt très court). |
| **Capacité de Traçabilité** | Nulle. | Nulle. | **100% traçable** (liens vers les sources). | Boîte noire opaque. |

---

## 3. Quand le Fine-Tuning est-il Légitime ?

Ne lancez un projet de fine-tuning (typiquement LoRA ou QLoRA sur un modèle à poids ouverts, par exemple des familles Llama, Mistral ou Qwen) que dans ces 4 scénarios stricts :
1. **Économie d'échelle sur les tokens** : Vous faites 1 million d'appels par jour avec un prompt de 3 000 tokens d'instructions. En distillant ces règles dans les poids d'un petit modèle (8B), le prompt passe à 100 tokens, divisant la facture par 10.
2. **Langage ou syntaxe propriétaire** : Manipulation d'un DSL interne, d'un langage de programmation rare ou de formats JSON hautement contraints où les modèles généralistes trébuchent.
3. **Latence critique extrême (< 200 ms)** : Pour éviter le prefill lourd de gros prompts sur un modèle frontier.
4. **Confidentialité absolue et souveraineté** : Obligation d'exécuter le modèle *on-premise* sur du matériel interne sans aucun appel sortant vers OpenAI ou Anthropic.
