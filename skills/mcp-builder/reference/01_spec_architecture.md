# Sous-Domaine 01 : Spécification & Architecture MCP

Ce guide synthétise les fondements de la spécification officielle du **Model Context Protocol (MCP)** (version de référence **2026-07-28**).

---

## 1. Vue d'Ensemble & Architecture Découplée

Le Model Context Protocol repose sur une architecture client-serveur standardisée :

```
┌────────────────────────────────────────────────────────┐
│                   HÔTE / APPLICATION                   │
│   (Claude Desktop, Google Antigravity, IDEs, Web App)  │
│                                                        │
│   ┌────────────────────┐      ┌────────────────────┐   │
│   │   Modèle IA (LLM)  │      │     Client MCP     │   │
│   └─────────┬──────────┘      └─────────┬──────────┘   │
└─────────────┼───────────────────────────┼──────────────┘
              │                           │ JSON-RPC 2.0
              │                           ▼
   ┌──────────┴───────────────┬──────────────────────────┐
   │                          │                          │
   ▼                          ▼                          ▼
┌──────────────┐       ┌──────────────┐           ┌──────────────┐
│ Serveur MCP  │       │ Serveur MCP  │           │ Serveur MCP  │
│ (PostgreSQL) │       │ (Fichiers)   │           │ (API GitHub) │
└──────────────┘       └──────────────┘           └──────────────┘
```

### Rôles distincts :
1. **L'Hôte (Host)** : L'application applicative contenant le LLM et l'interface utilisateur. Il orchestre les autorisations et affiche les résultats.
2. **Le Client MCP** : La brique protocolaire intégrée à l'hôte qui maintient les connexions 1-à-1 avec les serveurs MCP.
3. **Le Serveur MCP** : Un processus léger et dédié qui expose des données, des outils ou des prompts standardisés au client.

---

## 2. Les Trois Primitives Fondamentales de MCP

MCP standardise les échanges entre l'IA et le monde extérieur à travers 3 primitives :

### A. Les Outils (Tools) — Contrôlés par le Modèle
- **But** : Fonctions exécutables que le LLM peut choisir d'invoquer pour agir sur le monde extérieur (ex: créer un ticket, exécuter une requête SQL, envoyer un message).
- **Méthodes du protocole** :
  - `tools/list` : Renvoie la liste des outils avec leurs noms, descriptions et schémas d'arguments JSON Schema.
  - `tools/call` : Invoqué par le client avec les arguments fournis par le modèle.
- **Règle de conception** : Toujours associer chaque outil à une description claire et des types de paramètres explicites.

### B. Les Ressources (Resources) — Contrôlées par l'Application
- **But** : Données en lecture seule que l'application ou l'utilisateur choisit d'injecter dans le contexte du modèle (ex: contenu d'un fichier, logs d'un serveur, schéma d'une base).
- **Méthodes du protocole** :
  - `resources/list` : Liste les ressources disponibles et leurs URI (`file:///...`, `postgres://...`).
  - `resources/read` : Récupère le contenu textuel ou binaire d'une ressource via son URI.
  - `resources/templates/list` : Expose des modèles d'URI dynamiques avec paramètres (ex: `github://repos/{owner}/{repo}/issues`).

### C. Les Prompts — Contrôlés par l'Utilisateur
- **But** : Gabarits de requêtes ou workflows conversationnels prédéfinis facilitant des tâches complexes et répétitives (ex: revue de code, audit de sécurité, génération de tests).
- **Méthodes du protocole** :
  - `prompts/list` : Liste les prompts enregistrés.
  - `prompts/get` : Évalue le template avec des arguments pour injecter un message système ou utilisateur structuré.

---

## 3. Transports Protocolaires

MCP standardise deux modes de communication principaux reposant sur des payloads **JSON-RPC 2.0** :

| Transport | Cas d'Usage | Mécanisme Technique | Sécurité |
| :--- | :--- | :--- | :--- |
| **`stdio`** (Standard I/O) | Serveurs locaux sur la même machine (CLI, Desktop) | Le client lance le serveur comme processus enfant et communique via `stdin` / `stdout`. Pas de dépendance réseau. | Confinement local, pas de port réseau exposé. |
| **`Streamable HTTP`** (Standard Moderne) | Serveurs distants, cloud, multi-tenants, cloud agents | Échanges HTTP stateless scalables avec streaming chunked pour les réponses volumineuses. Remplace l'ancien mode SSE pur. | TLS 1.3 obligatoire, jetons Bearer / OAuth 2.0. |
| **`SSE`** (Hérité) | Serveurs distants simples | Connexion HTTP POST pour l'émission et flux SSE pour la réception asynchrone. Déprécié au profit de Streamable HTTP. | TLS/HTTPS, Bearer Auth. |

---

## 4. Cycle de Vie d'une Connexion & Négociation

1. **Initialisation (`initialize`)** :
   - Le client envoie sa version du protocole (ex: `2026-07-28`) et ses capacités (`roots`, `sampling`).
   - Le serveur répond avec ses propres capacités (`tools`, `resources`, `prompts`, `logging`) et ses métadonnées de version.
2. **Notification d'initialisation (`notifications/initialized`)** :
   - Le client confirme la réception et la négociation.
3. **Opérations normales** : Appels d'outils, lecture de ressources, notifications de changement.
4. **Fermeture** : Fermeture propre du transport ou fin du sous-processus.

