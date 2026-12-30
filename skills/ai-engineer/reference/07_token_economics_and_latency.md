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
│ • Coût : Base (1x).                   │ • Coût : 5x à 8x plus cher que l'input│
└───────────────────────────────────────┴───────────────────────────────────────┘
```

### Le Levier du Prompt Caching :
Les architectures modernes (Anthropic, OpenAI, Google, DeepSeek) permettent de mettre en **cache mémoire GPU** les préfixes de prompts récurrents (instructions système, schémas d'outils, contexte documentaire).
- **Gain Financier** : Les tokens de prompt cachés sont facturés avec une **réduction de 90 % ou plus** chez Anthropic, OpenAI et Google. L'écriture du cache peut être facturée un peu plus cher que l'input normal.
- **Gain de Latence** : Le TTFT s'effondre de 3 000 ms à moins de 250 ms.

---

## 2. La Pyramide de Routage Hiérarchique (*Model Cascading*)

Ne laissez jamais un modèle de pointe traiter des requêtes triviales :

```
                                    ▲
                                   / \
                                  /   \    NIVEAU 3 : MODÈLES FRONTIER
                                 /     \   (Claude Opus 5.6, GPT-6.3 Astra, Gemini Carbon)
                                /       \  • Raisonnement multi-étapes, arbitrage
                               /─────────\ • Coût : 4 à 8 $ (input), 20 à 40 $ (output) / M tokens
                              /           \• Latence : 2 000 à 5 000 ms
                             /             \
                            /               \ NIVEAU 2 : MODÈLES SPÉCIALISÉS / FLASH
                           /                 \(Claude Haiku 5.5, GPT-6 Luna, Gemini 3.5 Flash-Lite)
                          /                   \ • Extraction typée, classification, routage
                         /─────────────────────\• Coût : 0,10 à 0,30 $ (input), 0,50 à 2,50 $ (output) / M tokens
                        /                       \• Latence : 250 à 500 ms
                       /                         \
                      /                           \ NIVEAU 1 : HEURISTIQUES & RÈGLES
                     /                             \ (Regex, Algorithmes locaux, Cache SQL)
                    /                               \• Réponses standardisées, validation
                   /─────────────────────────────────\• Coût : 0.00 $ | Latence : < 5 ms
```

### Repères de prix

Prix API standard par million de tokens, relevés le 30 décembre 2026. Ils changent souvent : vérifiez-les avant tout calcul.

| Niveau | Modèle | Input | Output |
| --- | --- | --- | --- |
| Frontier | Claude Opus 5.6 | 4,00 $ | 20,00 $ |
| Frontier | GPT-6.3 Astra | 8,00 $ | 40,00 $ |
| Frontier | Gemini Carbon | 4,00 $ | 20,00 $ |
| Intermédiaire | Claude Sonnet 5.6 | 2,00 $ | 10,00 $ |
| Intermédiaire | GPT-6.2 Sol | 2,00 $ | 10,00 $ |
| Intermédiaire | Gemini Helium | 1,50 $ | 7,50 $ |
| Léger | Claude Haiku 5.5 (prompt jusqu'à 100 000 tokens) | 0,10 $ | 0,50 $ |
| Léger | GPT-6 Luna | 0,10 $ | 0,50 $ |
| Léger | Gemini 3.5 Flash-Lite | 0,30 $ | 2,50 $ |

Les prompts longs peuvent coûter plus cher. Sources : [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing).

---

## 3. Budget Financier & Calculateur de Rentabilité

Pour chaque projet d'agent IA, calculez le **Coût par Tâche Complétée (CPTC)** :

$$\text{CPTC} = \sum_{t=1}^{N} \Big( (\text{Input Tokens}_t \times P_{\text{in}}) + (\text{Output Tokens}_t \times P_{\text{out}}) \Big) + \text{Coût Outils Tiers}$$

### Règles de Gouvernance Budgétaire :
1. **Plafond Financier par Session (*Hard Budget Ceiling*)** :
   Définir une variable `max_cost_usd_per_run` (ex: 0,15 $ par tâche utilisateur). Si une boucle dépasse ce seuil suite à des retries répétés, la session est suspendue et bascule en assistance humaine.
2. **Extraction Typée sans Bavardage** :
   Bannir les réponses polies du LLM ("Certainement ! Voici l'analyse détaillée..."). Forcer des sorties JSON compactes (sorties structurées avec un schéma JSON strict) pour réduire la facture d'output de 60%. Ne comptez pas sur `temperature: 0.0` : certains modèles récents, comme Claude Sonnet 5.6, refusent ce paramètre.
3. **Streaming Obligatoire** :
   Dès qu'une interaction dépasse 1 seconde, le backend doit streamer les tokens via SSE (*Server-Sent Events*). L'utilisateur tolère une attente globale de 6 secondes si les premiers mots apparaissent en 300 ms.
