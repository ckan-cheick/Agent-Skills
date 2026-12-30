# 02. Harness Engineering & Contrôle de la Boucle d'Agent

> *"Un LLM n'a aucun bras, aucun œil et aucun pouvoir d'action. C'est le Harness qui lui donne des mains, protège le système contre ses dérives et empêche l'hallucination de détruire l'exécution."*

---

## 1. Anatomie de l'Agent Harness (Environnement Hôte)

Le **Harness** est le moteur d'exécution en code déterministe (Python, TypeScript, Go) qui encapsule le modèle de langage stochastique :

```
┌────────────────────────────────────────────────────────────────────────┐
│                             AGENT HARNESS                              │
│                                                                        │
│   ┌───────────────┐     Context In    ┌────────────────────────────┐   │
│   │ Working State │ ────────────────► │       LLM (Inférence)      │   │
│   │ & History Log │ ◄──────────────── │ (Génération texte/tokens)  │   │
│   └───────────────┘    Text / Calls   └──────────────┬─────────────┘   │
│           ▲                                          │                 │
│           │                                          ▼                 │
│           │                            ┌───────────────────────────┐   │
│           │                            │  Interception d'Action    │   │
│           │                            │  (Validation & Sandbox)   │   │
│           │                            └─────────────┬─────────────┘   │
│           │                                          │                 │
│           │ Réinjection d'Observation                 ▼                 │
│           │ (JSON / Texte d'exécution) ┌───────────────────────────┐   │
│           └─────────────────────────── │   Exécution Outil / API   │   │
│                                        │ (Recherche, SQL, Terminal)│   │
│                                        └───────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
```

### Le Rôle Crucial de l'Interception :
Si le Harness n'interrompt pas immédiatement la génération du LLM dès l'émission d'un `tool_call`, le LLM continue à prédire la suite des tokens et **invente de toutes pièces une fausse observation** ("J'ai exécuté la requête SQL et trouvé 42 résultats...").
Le Harness coupe la parole au LLM, appelle le vrai système d'information, et réinjecte la vraie donnée.

---

## 2. Le Cycle ReAct (*Reasoning and Acting*)

Théorisé par Yao et al. (2022), le cycle ReAct alterne systématiquement réflexion explicite et action dans une boucle fermée :

```
                     ┌───────────────────────┐
                     │  1. PERCEIVE (Voir)   │
                     │  Lecture du contexte  │
                     └───────────┬───────────┘
                                 │
                                 ▼
                     ┌───────────────────────┐
                     │  2. REASON (Penser)   │
                     │  Chain-of-Thought     │
                     └───────────┬───────────┘
                                 │
                                 ▼
                     ┌───────────────────────┐
                     │   3. ACT (Agir)       │
                     │  Appel d'outil / API  │
                     └───────────┬───────────┘
                                 │
                                 ▼
                     ┌───────────────────────┐
                     │  4. OBSERVE (Constater)│
                     │  Résultat réel reçu   │
                     └───────────┬───────────┘
                                 │
                                 └──► Reboucler jusqu'à l'arrêt
```

---

## 3. Les 5 Composantes Indispensables d'un Agent

| Composante | Rôle Système | Bonnes Pratiques d'Architecture |
| :--- | :--- | :--- |
| **1. Le Cerveau (*Model*)** | Raisonnement & Prise de décision. | Choisir le bon compromis capacité / coût (Frontier vs Small Model). |
| **2. Le Prompt Système** | Identité, limites, contrat de format. | Markdown concis, règles d'invariants, consignes anti-débordement. |
| **3. Les Outils (*Tools / Hands*)** | Interaction avec le monde extérieur. | Schémas typés stricts (JSON Schema / Zod), descriptions d'outils univoques. |
| **4. La Mémoire de Travail** | Fenêtre de contexte immédiate. | Élagage actif, compaction, et offloading des retours massifs. |
| **5. Le Harness d'Exécution** | Boucle, sandbox, timeouts, observabilité. | Plafond d'itérations, gestion des exceptions, barrières de sécurité. |

---

## 4. Loop Engineering : Sécuriser la Boucle contre les Dérives

Une boucle d'agent non surveillée est une catastrophe financière et opérationnelle garantie (boucles infinies, outils en échec répété).

```python
# Modèle d'ingénierie de boucle robuste (Harness Pattern)
def execute_agent_loop(prompt: str, tools: dict, max_iterations: int = 10) -> str:
    state = initialize_state(prompt)
    
    for iteration in range(1, max_iterations + 1):
        # 1. Inférence du LLM
        decision = llm_inference(state)
        
        # 2. Condition de sortie nominale
        if decision.is_final_answer:
            return decision.final_text
            
        # 3. Interception et exécution protégée d'outil
        try:
            tool_name = decision.tool_call.name
            tool_args = decision.tool_call.args
            
            # Validation des permissions sandbox
            assert_tool_allowed(tool_name, state)
            
            # Exécution réelle avec timeout strict
            observation = execute_with_timeout(tools[tool_name], tool_args, timeout_sec=15)
            
        except Exception as error:
            # RÈGLE D'OR : Ne jamais crasher le programme !
            # Renvoyer l'erreur sous forme de texte au LLM pour qu'il s'adapte.
            observation = f"Erreur d'exécution de l'outil '{tool_name}' : {str(error)}. Veuillez adapter votre stratégie."
            
        # 4. Réinjection de l'observation dans l'historique
        state.append_observation(tool_name, observation)
        
    # 5. Sortie Dégradée (Graceful Exit) si plafond atteint
    return llm_fallback_synthesis(state, reason="Plafond d'itérations maximal atteint.")
```

### Les 3 Garde-Fous Absolus du Loop Engineering :
1. **Plafond d'itérations (*Max Iterations*)** : Jamais de boucle `while True`. Toujours un plafond (typiquement 8 à 15 tours).
2. **Timeout par outil** : Tout appel externe qui ne répond pas sous 10 à 30 secondes est tué et renvoyé en erreur d'observation.
3. **Détecteur de répétition (*Stagnation Detector*)** : Si l'agent appelle 3 fois consécutives le même outil avec exactement les mêmes paramètres sans progresser, le Harness interrompt la boucle et exige un plan alternatif.
