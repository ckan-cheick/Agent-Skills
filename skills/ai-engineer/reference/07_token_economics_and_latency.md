# 07. Économie des Tokens, Latence & Routage Multi-Niveaux

> *"Chaque token généré a un coût financier et une taxe de latence. Un système IA de production bien architecturé ne résout pas tout avec le modèle le plus cher : il route 80% des requêtes vers des modèles légers ou du cache pour préserver ses marges et offrir une réactivité instantanée."*

---

## 1. La Mécanique Économique de l'Inférence

L'inférence d'un LLM repose sur deux régimes de calcul distincts :

```
┌───────────────────────────────────────┬───────────────────────────────────────┐
│ 1. PHASE DE PREFILL (Tokens d'Entrée) │ 2. PHASE DE DECODE (Tokens de Sortie) │
├───────────────────────────────────────┼───────────────────────────────────────┤
│ • Lit et encode le prompt complet.    │ • Génère la réponse token par token.  │
│ • Parallélisable sur GPU (Compute).   │ • Séquentiel (Memory-Bandwidth Bound).│
│ • Métrique : TTFT (Time To First Token)│ • Métrique : TPS (Tokens Per Second). │
│ • Coût : Base (1x).                   │ • Coût : 3x à 5x plus cher que l'input│
└───────────────────────────────────────┴───────────────────────────────────────┘
```

### Le Levier du Prompt Caching :
Les architectures modernes (Anthropic, DeepSeek, OpenAI) permettent de mettre en **cache mémoire GPU** les préfixes de prompts récurrents (instructions système, schémas d'outils, contexte documentaire).
- **Gain Financier** : Les tokens de prompt cachés sont facturés avec une **réduction de 75% à 90%**.
- **Gain de Latence** : Le TTFT s'effondre de 3 000 ms à moins de 250 ms.

---

## 2. La Pyramide de Routage Hiérarchique (*Model Cascading*)

Ne laissez jamais un modèle de pointe traiter des requêtes triviales :

```
                                    ▲
                                   / \
                                  /   \    NIVEAU 3 : MODÈLES FRONTIER
                                 /     \   (Claude 3.5 Sonnet, GPT-4o, Gemini Pro)
                                /       \  • Raisonnement multi-étapes, arbitrage
                               /─────────\ • Coût : ~3.00 $ à 15.00 $ / M tokens
                              /           \• Latence : 2 000 à 5 000 ms
                             /             \
                            /               \ NIVEAU 2 : MODÈLES SPÉCIALISÉS / FLASH
                           /                 \(Gemini Flash, Haiku, GPT-4o-mini)
                          /                   \ • Extraction typée, classification, routage
                         /─────────────────────\• Coût : ~0.15 $ à 0.60 $ / M tokens
                        /                       \• Latence : 250 à 500 ms
                       /                         \
                      /                           \ NIVEAU 1 : HEURISTIQUES & RÈGLES
                     /                             \ (Regex, Algorithmes locaux, Cache SQL)
                    /                               \• Réponses standardisées, validation
                   /─────────────────────────────────\• Coût : 0.00 $ | Latence : < 5 ms
```

---

## 3. Budget Financier & Calculateur de Rentabilité

Pour chaque projet d'agent IA, calculez le **Coût par Tâche Complétée (CPTC)** :

$$\text{CPTC} = \sum_{t=1}^{N} \Big( (\text{Input Tokens}_t \times P_{\text{in}}) + (\text{Output Tokens}_t \times P_{\text{out}}) \Big) + \text{Coût Outils Tiers}$$

### Règles de Gouvernance Budgétaire :
1. **Plafond Financier par Session (*Hard Budget Ceiling*)** :
   Définir une variable `max_cost_usd_per_run` (ex: 0,15 $ par tâche utilisateur). Si une boucle dépasse ce seuil suite à des retries répétés, la session est suspendue et bascule en assistance humaine.
2. **Extraction Typée sans Bavardage** :
   Bannir les réponses polies du LLM ("Certainement ! Voici l'analyse détaillée..."). Forcer des sorties JSON compactes (`temperature: 0.0` et `response_format: json_schema`) pour réduire la facture d'output de 60%.
3. **Streaming Obligatoire** :
   Dès qu'une interaction dépasse 1 seconde, le backend doit streamer les tokens via SSE (*Server-Sent Events*). L'utilisateur tolère une attente globale de 6 secondes si les premiers mots apparaissent en 300 ms.
