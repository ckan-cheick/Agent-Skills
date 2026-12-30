# Sous-Domaine 06 : System Design & Architecture à Grande Échelle

Ce guide détaille la méthodologie rigoureuse de **System Design**, le parcours d'évolution d'une architecture de **1 serveur à plusieurs millions d'utilisateurs**, ainsi que 3 cas d'études réels complets.

---

## 1. Le Framework de System Design en 4 Étapes

Pour concevoir une architecture robuste ou structurer un document de conception technique (*Design Doc*) :

```
┌────────────────────────────────────────────────────────┐
│ 1. CLARIFICATION DES BESOINS                           │
│    - Fonctionnels : Ce que le système doit faire.      │
│    - Non-Fonctionnels : Latence (P99 < 200ms),         │
│      Disponibilité (99.99%), Cohérence (ACID vs Eventual)│
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ 2. ESTIMATIONS PRÉALABLES (Back-of-the-Envelope)       │
│    - DAU (Daily Active Users) & MAU.                   │
│    - Requêtes par seconde : QPS (Lecture) / TPS (Écriture)│
│    - Débit réseau (Bandwidth) & Stockage cumulé à 5 ans│
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ 3. CONCEPTION HAUT NIVEAU                              │
│    - Schéma synoptique : Client -> DNS -> CDN/LB ->   │
│      Stateless APIs -> Cache -> Base de Données.       │
│    - Définition des contrats d'API principaux.         │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ 4. GOULOTS D'ÉTRANGLEMENT & EXTENSIBILITÉ               │
│    - Élimination des points uniques de défaillance.    │
│    - Stratégies de cache, partitionnement et reprise.  │
└────────────────────────────────────────────────────────┘
```

---

## 2. Évolution d'une Architecture : De 1 à 10 Millions d'Utilisateurs

1. **Stade 1 : Le Serveur Unique (< 1 000 DAU)**  
   L'application web, l'API et la base de données tournent sur la même machine. Idéal pour valider un MVP sans frais d'infrastructure.
2. **Stade 2 : Séparation Application / Base de Données (1 000 à 10 000 DAU)**  
   La base de données relationnelle est isolée sur son propre serveur optimisé pour les disques et la mémoire vive.
3. **Stade 3 : Répartiteur de Charge (Load Balancer) & APIs Stateless (10 000 à 100 000 DAU)**  
   Un Load Balancer (AWS ALB, Nginx, Cloudflare) distribue le trafic entre plusieurs instances applicatives identiques. Les sessions utilisateur sont externalisées dans un cache partagé.
4. **Stade 4 : Répliques de Lecture (Read Replicas) (100 000 à 500 000 DAU)**  
   Une instance Primaire gère les écritures (`INSERT`, `UPDATE`, `DELETE`) et réplique de manière asynchrone vers plusieurs répliques de lecture chargées des requêtes `SELECT`.
5. **Stade 5 : Couche de Cache En-Mémoire (Redis) (500 000 à 1 000 000 DAU)**  
   Mise en place du pattern **Cache-Aside** pour soulager la base de données des données lues fréquemment mais rarement modifiées. Configuration de politiques d'éviction LRU (*Least Recently Used*) et de durées de vie (*TTL*).
6. **Stade 6 : Partitionnement Horizontal (Database Sharding) (1M à 5M DAU)**  
   Découpage des tables volumineuses sur plusieurs bases de données physiques distinctes selon une clé de hachage déterministe (ex: `user_id % N`).
7. **Stade 7 : Architecture Événementielle & Files Asynchrones (> 10M DAU)**  
   Traitement asynchrone des tâches lourdes (notifications, génération de rapports, calculs statistiques) via des courtiers de messages à haut débit (**Apache Kafka**, **RabbitMQ**, **AWS SQS**).

---

## 3. Cas d'Études Systèmes de Référence

### A. Plateforme de Streaming Audio (Modèle Spotify)
- **Workflow de lecture** : Le client clique sur "Play" $\rightarrow$ requête API légère pour récupérer les métadonnées de la piste $\rightarrow$ renvoi d'une URL pré-signée vers le CDN le plus proche $\rightarrow$ streaming direct des morceaux audio découpés en blocs de 3 à 5 secondes.
- **Stockage des médias** : Fichiers immuables stockés sur un stockage objet (AWS S3) et mis en cache sur des CDN Edge régionaux avec politique d'éviction agressive.

### B. Système de Réservation Hôtelière (Modèle Booking)
- **Défi** : Prévenir la double réservation (*Double-Booking*) sous forte concurrence mondiale.
- **Solution** : Transaction relationnelle avec **verrouillage optimiste** (numéro de version sur la chambre) ou **verrouillage pessimiste** court (`SELECT FOR UPDATE`), combiné à un moteur de recherche dédié (**ElasticSearch**) mis à jour de manière asynchrone pour filtrer par ville, prix et commodités.

### C. Messagerie Instantanée Temps Réel (Modèle WhatsApp)
- **Connexions** : Maintien de millions de connexions persistantes bidirectionnelles légères via **WebSockets** ou protocoles binaires optimisés.
- **Base de données d'écriture** : Stockage distribué NoSQL clé-valeur / colonnes larges (**Apache Cassandra**, **DynamoDB**) conçu pour absorber des centaines de milliers de messages par seconde avec partitionnement par identifiant de conversation (`chat_id`).
- **Présence en ligne** : Clés Redis à expiration courte (*Heartbeat*) pour afficher le statut "En ligne".
