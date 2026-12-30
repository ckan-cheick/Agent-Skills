# Template de Conception Technique & System Design (Design Doc Template)

Utilisez ce modèle pour formaliser l'architecture de nouveaux systèmes avant toute phase d'implémentation.

---

## 1. Contexte & Objectifs
- **Titre du Système** :
- **Auteur(s)** :
- **Date & Version** :
- **Résumé exécutif (Abstract)** : 2-3 phrases résumant le problème résolu et l'approche retenue.

---

## 2. Exigences du Système
### A. Exigences Fonctionnelles
1. L'utilisateur doit pouvoir...
2. Le système doit automatiquement...

### B. Exigences Non-Fonctionnelles (SLAs / SLOs)
- **Latence cible** : P50 < ... ms, P99 < ... ms.
- **Disponibilité attendue** : 99,9 % ou 99,99 %.
- **Modèle de cohérence** : Cohérence forte (ACID) vs Cohérence éventuelle (Eventual Consistency).
- **Sécurité & Confidentialité** : Chiffrement au repos/en transit, conformité RGPD, gestion RBAC/ABAC.

---

## 3. Estimations Préalables (Back-of-the-Envelope)
- **Utilisateurs Actifs Quotidiens (DAU)** :
- **Débit de Lecture estimé (QPS)** :
- **Débit d'Écriture estimé (TPS)** :
- **Stockage requis par an** : `Nombre d'écritures/jour * Taille payload * 365`.
- **Bande passante réseau estimée** :

---

## 4. Architecture Haut Niveau (Schéma & Flux)
```
[Client Web / Mobile] 
          │ (HTTPS / TLS 1.3)
          ▼
   [Cloudflare / CDN]
          │
          ▼
[API Gateway / Load Balancer]
          │
  ┌───────┴───────┐
  ▼               ▼
[Stateless App] [Stateless App] ──> [Cache Redis (TTL & LRU)]
  │               │
  └───────┬───────┘
          ▼
 [Primary DB (Postgres)] ──(Async Rep)──> [Read Replicas]
          │
          ▼ (Outbox Pattern)
 [Message Broker (Kafka / SQS)] ──> [Worker Services (Async Tasks)]
```

---

## 5. Choix de Conception Détaillés & Justifications
- **Moteur de Données (Base de données)** : Justification du choix (SQL relationnel vs NoSQL).
- **Stratégie d'Idempotence** : Utilisation d'un header `Idempotency-Key` avec verrouillage Redis temporaire.
- **Gestion des Défaillances (Circuit Breakers & Retries)** : Politiques de retry avec backoff exponentiel et jitter.

---

## 6. Risques Identifiés & Alternatives Rejetées
- **Alternative A étudiée** : Pourquoi a-t-elle été rejetée ?
- **Alternative B étudiée** : Pourquoi a-t-elle été rejetée ?
- **Goulots d'étranglement potentiels** et plan de mitigation.
