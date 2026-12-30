# 03. Context Engineering & Architecture de la Mémoire

> *"Le contexte d'un LLM n'est pas un disque dur passif dans lequel on peut déverser des gigaoctets de données : c'est une mémoire de travail à attention limitée qui se dégrade rapidement dès qu'on y accumule du bruit."*

---

## 1. Le Phénomène de *Context Rot* & *Lost in the Middle*

Bien que les fenêtres de contexte modernes atteignent 128k à 1 million de tokens, **la capacité de raisonnement effectif s'érode bien avant d'atteindre la limite**.

```
    EFFICACITÉ DE L'ATTENTION DU LLM (Courbe en U)
    100% ▲  ┌───────────────────┐               ┌───────────────────┐
         │  │ 1. DÉBUT DU PROMPT │               │ 3. FIN DU PROMPT  │
         │  │ (Instructions &    │               │ (Dernière query   │
         │  │  Context Cards)    │               │  & Trigger)       │
         │  └─────────┬─────────┘               └─────────▲─────────┘
         │            │                                   │
     40% │            └───────────────┐   ┌───────────────┘
         │                            ▼   │
         │                     ┌──────────────────┐
         │                     │ 2. ZONE MORTE    │
         │                     │ (Lost in Middle) │
         │                     │ Détails ignorés  │
         │                     └──────────────────┘
      0% └─────────────────────────────────────────────────────────────►
          0 tokens                                           128k tokens
```

---

## 2. Les 4 Modes de Défaillance du Contexte (*Context Failure Modes*)

```
┌──────────────────────┬─────────────────────────────────────────────────┐
│ Failure Mode         │ Symptôme & Solution Architecturale              │
├──────────────────────┼─────────────────────────────────────────────────┤
│ 1. Context Poisoning │ L'agent écrit une supposition erronée au tour 2 │
│                      │ et la traite comme un fait établi au tour 8.    │
│                      │ ──► Solution : Validation stricte avant écriture│
├──────────────────────┼─────────────────────────────────────────────────┤
│ 2. Context Distraction│ L'historique d'actions est si volumineux que le │
│                      │ modèle perd le fil de l'objectif initial.       │
│                      │ ──► Solution : Compaction & Rolling Summary     │
├──────────────────────┼─────────────────────────────────────────────────┤
│ 3. Context Confusion │ Proposer 40 outils dans le prompt système fait  │
│    (Tool Sprawl)     │ chuter la précision de sélection d'outil de 35%.│
│                      │ ──► Solution : Divulgation Progressive (Skills) │
├──────────────────────┼─────────────────────────────────────────────────┤
│ 4. Context Clash     │ Deux instructions contradictoires coexistent    │
│                      │ dans l'historique suite à un changement d'avis. │
│                      │ ──► Solution : Élagage sélectif (*Pruning*)     │
└──────────────────────┴─────────────────────────────────────────────────┘
```

---

## 3. Techniques Avancées de Context Management

1. **Le Déchargement (*Offloading*)** :
   Quand un outil renvoie un retour lourd (ex: un dump JSON de 5 000 lignes ou un fichier log), ne **JAMAIS** l'injecter brut dans le prompt. Le Harness écrit les données sur disque ou dans un blob S3, et n'injecte dans le contexte que le résumé et le chemin d'accès (`file:///tmp/query_results.json`).
2. **La Divulgation Progressive (*Progressive Disclosure* - Pattern Skills)** :
   Au démarrage, l'agent ne connaît que la liste des noms de compétences et une description d'une ligne (~50 tokens par skill). Ce n'est que lorsqu'il décide d'activer une compétence qu'il lit le fichier d'instructions complet (`SKILL.md`).
3. **Le Rolling Window & Smart Pruning** :
   Conserver les $K$ derniers messages utilisateur/assistant, tout en résumant périodiquement les blocs intermédiaires d'outils.

---

## 4. Architecture de Mémoire Tripartite

Pour garantir la persistance des données au-delà d'une session unique :

```
                        ┌──────────────────────────────┐
                        │      MÉMOIRE LONG TERME      │
                        └──────────────┬───────────────┘
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        │                              │                              │
        ▼                              ▼                              ▼
┌───────────────────────┐      ┌───────────────────────┐      ┌───────────────────────┐
│ 1. MÉMOIRE SÉMANTIQUE │      │ 2. MÉMOIRE ÉPISODIQUE │      │ 3. MÉMOIRE PROCÉDURALE│
│   (Faits et Profil)   │      │   (Histoire & Temps)  │      │  (Règles & Savoirs)   │
├───────────────────────┤      ├───────────────────────┤      ├───────────────────────┤
│ • PostgreSQL / SQL    │      │ • Vector Store        │      │ • Fichiers Markdown   │
│ • Tables typées       │      │ • Logs horodatés      │      │ • Guides métiers      │
│ • Exactitude 100%     │      │ • Résumés de sessions │      │ • Schémas de code     │
│ • Synchrone           │      │ • Recherche sim/cos   │      │ • Lazy-loaded         │
└───────────────────────┘      └───────────────────────┘      └───────────────────────┘
```

### Ingestion vs Restitution :
- **Ingestion Asynchrone (*Out of Hot Path*)** : L'analyse des échanges pour extraire de nouveaux faits mémorisables est effectuée par un modèle léger en tâche de fond une fois la réponse servie à l'utilisateur, pour ne pas ajouter de latence.
- **Restitution par Context Card** : Au début de chaque nouvelle session, une recherche sémantique sélectionne les 5 faits les plus pertinents et les injecte dans une carte contextuelle en haut du prompt :
  ```markdown
  <user_context>
  - Nom : Alexandre | Rôle : Lead Architecte
  - Préférence : Préfère TypeScript à Python ; refuse les ORMs lourds.
  - Projet actif : Refonte du moteur de facturation Stripe.
  </user_context>
  ```
