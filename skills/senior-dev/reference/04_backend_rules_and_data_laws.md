# Sous-Domaine 04 : Backend, Bases de Données, APIs & Permissions

Ce guide rassemble les **8 règles backend**, les **7 lois des bases de données**, les standards de **conception d'APIs** et l'**architecture de permissions** caractéristiques d'un développeur senior.

---

## 1. Les 8 Règles d'Or Backend du Développeur Senior

1. **Coder le chemin d'échec (*Failure Path*) en premier** :  
   Les juniors codent pour le cas idéal (*Happy Path*). Les seniors conçoivent d'abord la gestion des pannes : timeouts de base de données, déconnexions réseau, saturation des pools de connexions, rate limiting. En environnement distribué, l'échec est le comportement par défaut.
2. **Le Schéma de données est plus important que le Code** :  
   Un code imparfait se refactore en une demi-journée. Un schéma de base de données bancal (index manquants, types inadaptés, tables dénormalisées sans raison) paralyse le système à 10 millions de lignes et engendre des migrations à haut risque.
3. **Le silence opérationnel est votre pire ennemi** :  
   Une panne silencieuse coûte infiniment plus cher qu'un crash explicite. Mettre en place des logs structurés (JSON format), des métriques applicatives (latence P95/P99, taux d'erreurs 5xx) et du traçage distribué (OpenTelemetry).
4. **Interdiction absolue pour les services de se mentir entre eux** :  
   Un service ne doit jamais écrire directement dans la table d'un autre service ni contourner les frontières d'API déclarées.
5. **Supposer que toute requête d'écriture sera exécutée au moins deux fois (Idempotence)** :  
   Double-clic de l'utilisateur, retries automatiques du réseau, rediffusion d'événements Kafka. Tout endpoint d'écriture sensible (paiement, création de ressource) doit exiger une **clé d'idempotence (`Idempotency-Key`)**.
6. **Le "Code Intelligent" est un passif, pas un actif** :  
   Proscrire les one-liners obscurs et les acrobaties syntaxiques. Préférer du code lisible, explicite et ennuyeux qu'un collègue fatigué peut déboguer un vendredi soir sans effort mental.
7. **Chaque dépendance ajoutée est une dette technique non chiffrée** :  
   Ne jamais importer une dépendance externe pour 20 lignes de code utilitaire. Vous devenez responsable des failles de sécurité, des incompatibilités de versions et de la maintenance de ce paquet tiers.
8. **Ne jamais déployer ce qu'on ne peut pas annuler instantanément (Rollback)** :  
   Déploiements progressifs sous **Feature Flags**, et migrations de base de données rétro-compatibles en deux étapes (*Pattern Expand and Contract*).

---

## 2. Les 7 Lois des Bases de Données (Senior Level)

1. **Identifier le Profil de Charge (Workload Profile)** :  
   - *Read-Heavy* (90 % de lectures) : Se résout via des répliques de lecture (*Read Replicas*) et une couche de cache (Redis).
   - *Write-Heavy* (fort volume d'écritures) : Nécessite du partitionnement horizontal (*Sharding*), des bases NoSQL distribuées (Cassandra/DynamoDB) ou des files d'ingestion (Kafka).
2. **Savoir quand une seule base de données suffit** :  
   Ne pas adopter l'architecture polyglotte (Postgres + Redis + ElasticSearch + MongoDB + Neo4j) dès le jour 1. Chaque moteur supplémentaire multiplie les coûts opérationnels et les risques d'incohérence.
3. **Déclarer la Source Unique de Vérité (Single Source of Truth)** :  
   Être explicite sur le système autoritaire. Le cache Redis et les index ElasticSearch sont des copies secondaires ; la base de données relationnelle transactionnelle reste la source absolue.
4. **Tester les restaurations réelles, pas seulement les sauvegardes** :  
   Avoir des backups automatiques ne garantit rien. Le seul indicateur valable est la capacité vérifiée à restaurer la base de données en moins de 30 minutes lors d'un test de basculement (*Disaster Recovery*).
5. **Mesurer les latences P95 et P99 sous charge** :  
   La moyenne (P50) est trompeuse. La latence P99 reflète l'expérience vécue par vos clients lors des pics de trafic.
6. **Exploiter les services gérés (Managed Services)** :  
   Déléguer la maintenance des sauvegardes, de la réplication et du patching matériel (AWS RDS, Cloud SQL) tant que le coût d'équipe le justifie.
7. **Concevoir pour la réversibilité** :  
   Ne pas se lier irrémédiablement aux extensions propriétaires d'un moteur de base de données sans stratégie de repli.

---

## 3. Conception d'APIs de Niveau Senior

### RESTful Best Practices
- **Noms de ressources au pluriel** : `/api/v1/orders`, `/api/v1/users/{id}/invoices`.
- **Verbes HTTP rigoureux** : `GET` (lecture sans effet de bord), `POST` (création), `PUT` (remplacement intégral idempotent), `PATCH` (mise à jour partielle), `DELETE` (suppression idempotente).
- **Codes de Statut Précis** : `201 Created` (avec en-tête `Location`), `204 No Content`, `400 Bad Request` (avec détails de validation), `401 Unauthorized` (non authentifié), `403 Forbidden` (authentifié mais droits insuffisants), `429 Too Many Requests`.
- **Pagination & Limitation** : Ne jamais exposer de collection sans pagination obligatoire par curseur ou offset (`limit`, `cursor`).

### Matrice Décisionnelle : REST vs GraphQL vs gRPC
- **REST** : Standard universel pour les APIs publiques et B2B, excellent support de mise en cache HTTP/CDN.
- **GraphQL** : Résout l'*over-fetching* et l'*under-fetching* pour les interfaces riches (web & mobile). Nécessite une limitation stricte de profondeur des requêtes (*Query Depth Limiting*) pour parer aux attaques DoS.
- **gRPC** : Sérialisation binaire ultra-rapide (Protocol Buffers) sur HTTP/2. Idéal pour les communications inter-services à très faible latence dans un cluster.

---

## 4. Architecture de Permissions : Du Rôle Simple vers ABAC

> **Pourquoi `if (user.role === 'admin')` est un anti-pattern :**  
> Les rôles simples s'effondrent dès que les règles métier s'affinent (ex: "Un utilisateur standard peut éditer ses propres articles, mais pas ceux des autres, sauf s'il est modérateur de la catégorie").

### Le Modèle Action + Ressource (`action:resource`)
Décomposer les habilitations en verbes et objets concrets : `create:invoice`, `read:report`, `delete:comment`.

### Comparatif RBAC vs ABAC

```
RBAC (Role-Based) :
Utilisateur ──> Rôle (Manager) ──> Liste de Permissions ("update:order")

ABAC (Attribute-Based) :
Évalue dynamiquement la règle :
Peut exécuter Action ("delete:comment") SI :
  - Sujet : user.id === comment.authorId
  OU
  - Sujet : user.role === 'admin'
  ET
  - Contexte : comment.createdAt < 24h
```

---

## 5. Architecture d'Upload de Fichiers à Grande Échelle

Pour transférer des fichiers volumineux (vidéos, archives, photos haute résolution) sans saturer vos serveurs applicatifs :

1. Le client demande à l'API une **URL pré-signée** (*Pre-signed URL* AWS S3 / Google Cloud Storage) en envoyant les métadonnées (nom, taille, mime-type).
2. L'API vérifie les droits de l'utilisateur, réserve un ID dans la base de données et renvoie l'URL pré-signée temporaire (durée de validité : 5 à 15 minutes).
3. Le client envoie directement le flux binaire vers le stockage objet (*Direct Upload to S3*). Vos serveurs backend ne voient jamais passer les octets.
4. Le stockage objet émet un événement webhook (S3 Event Notifications / SQS) vers un worker d'arrière-plan pour déclencher les traitements asynchrones (compression, transcodage, antivirus).
