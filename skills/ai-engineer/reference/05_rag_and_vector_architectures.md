# 05. Architectures RAG Modernes & Recherche Hybride

> *"Le RAG naïf (Chunking fixe de 500 tokens + Embeddings purs + Top-K) est mort en production. Sans recherche hybride, réordonnancement (Reranking) et chunking contextuel, votre système renverra des morceaux de texte hors-sujet qui empoisonneront l'attention du LLM."*

---

## 1. Pourquoi le RAG Vectoriel Naïf Échoue

1. **L'aveuglement sémantique aux identifiants exacts** : Les embeddings capturent le sens global, mais sont incapables de distinguer précisément un code produit `SKU-84920` d'un `SKU-84921`, ou une référence légale `Article L. 122-4` de `Article L. 122-5`.
2. **Le problème de la granularité (*The Chunking Dilemma*)** :
   - *Chunks trop petits* : Perte de contexte général et d'antécédents logiques.
   - *Chunks trop grands* : Dilution de l'information clé et saturation de la fenêtre d'attention.
3. **Le manque de temporalité** : Un document de 2021 peut avoir un score de similarité cosinus supérieur à une mise à jour de 2026 traitant du même sujet.

---

## 2. Le Pipeline RAG Moderne en Deux Étapes (*Two-Stage Retrieval*)

```
[ Requête Utilisateur ]
           │
           ├───────────────────────────────┬───────────────────────────────┐
           ▼                                                               ▼
┌───────────────────────┐                                       ┌───────────────────────┐
│  RECHERCHE LEXICALE   │                                       │  RECHERCHE SÉMANTIQUE │
│ (BM25 / Mots-clés /   │                                       │ (Dense Embeddings     │
│  Codes exacts / Typo) │                                       │  Cosine / HNSW)       │
└──────────┬────────────┘                                       └──────────┬────────────┘
           │ (Top 50 candidats)                                            │ (Top 50 candidats)
           └───────────────────────────────┬───────────────────────────────┘
                                           │
                                           ▼
                       ┌───────────────────────────────────────┐
                       │ FUSION DES RANGS (RRF / Hybrid Merge) │
                       └───────────────────┬───────────────────┘
                                           │ (Top 30 fusionnés)
                                           ▼
                       ┌───────────────────────────────────────┐
                       │ RÉORDONNANCEMENT (Cross-Encoder /     │
                       │ Cohere Rerank / BGE-Reranker)         │
                       └───────────────────┬───────────────────┘
                                           │ (Top 5 ultra-pertinents)
                                           ▼
                       ┌───────────────────────────────────────┐
                       │ COMPACTION & INJECTION DANS LE PROMPT │
                       └───────────────────────────────────────┘
```

---

## 3. Stratégies de Découpage (*Chunking Strategies*)

| Méthode | Principe | Cas d'Usage Idéal |
| :--- | :--- | :--- |
| **Découpage Fixe (Fixed Size)** | Tranches rigides de $N$ tokens avec recouvrement (*overlap*) de 15%. | Texte brut homogène sans structure (romans, transcriptions audio). |
| **Découpage Hiérarchique (Markdown / AST)** | Découpe selon la structure des titres (`#`, `##`, `###`) et blocs de code. | Documentation technique, code source, spécifications logicielles. |
| **Document Parent-Enfant (*Parent-Child Retrieval*)** | On indexe de minuscules résumés/phrases pour la recherche, mais on injecte le chapitre parent complet lors de la génération. | Manuels denses où la précision lexicale nécessite le contexte global. |
| **Découpage Sémantique (*Semantic Chunking*)** | Détecte les ruptures de sens par calcul de distance cosinus entre phrases consécutives. | Articles de presse, comptes-rendus de réunions sans titres formels. |

---

## 4. Comparatif des Bases Vectorielles (Vector DB Selection)

| Solution | Type | Forces | Limites | Quand la choisir ? |
| :--- | :--- | :--- | :--- | :--- |
| **`pgvector` (PostgreSQL)** | Extension SQL relationnelle | Zéro infrastructure séparée, requêtes ACID hybrides (JOIN SQL + Vecteur). | Indexation plus lente sur $> 5\text{M}$ vecteurs. | **Par défaut pour 90% des projets.** |
| **`Qdrant`** | Base vectorielle dédiée (Rust) | Performance extrême, filtrage de payload très riche, mode cloud ou embarqué. | Infrastructure additionnelle à manager. | Projets orientés recherche lourde et haute fréquence. |
| **`Chroma`** | Base légère embarquée | Zéro configuration, idéale pour prototypage rapide et tests locaux. | Non taillée pour la haute disponibilité clusterisée. | Spikes, POCs et tests unitaires. |
| **`Pinecone`** | Service Cloud managé | Zéro maintenance serveur, scalabilité automatique transparente. | Coût élevé, dépendance cloud propriétaire. | Équipes sans compétence DevOps dédiée. |
