# Sous-Domaine 03 : Clean Architecture, SOLID & Microservices

Ce guide présente l'architecture logicielle selon les principes **S.O.L.I.D.**, la **Clean Architecture** (Robert C. Martin) et la conception de systèmes distribués et microservices (**Sam Newman**).

---

## 1. Les Principes S.O.L.I.D. Revisités pour l'Ingénierie Moderne

Les principes SOLID ne sont pas des dogmes abstraits, mais des garde-fous concrets contre la rigidité et la fragilité du code :

1. **SRP (Single Responsibility Principle - Responsabilité Unique)** :
   - *Définition moderne* : Un module ou une classe ne doit avoir qu'une **seule raison de changer**, c'est-à-dire ne répondre qu'à un **seul acteur ou rôle métier** (ex: les besoins du département Finance ne doivent pas impacter la classe qui gère les notifications Marketing).
2. **OCP (Open-Closed Principle - Ouvert / Fermé)** :
   - Un composant logiciel doit être **ouvert à l'extension**, mais **fermé à la modification**. On doit pouvoir ajouter un nouveau mode de paiement (ex: Apple Pay) en créant une nouvelle classe implémentant `PaymentGateway` sans toucher au moteur de commande existant.
3. **LSP (Liskov Substitution Principle - Substitution de Liskov)** :
   - Si $S$ est un sous-type de $T$, les objets de type $T$ doivent pouvoir être remplacés par des objets de type $S$ sans altérer le comportement du système. Éviter d'hériter d'une classe pour désactiver la moitié de ses méthodes avec `throw new UnsupportedOperationException()`.
4. **ISP (Interface Segregation Principle - Ségrégation des Interfaces)** :
   - Mieux vaut plusieurs interfaces fines et spécialisées (`ReadableStream`, `WritableStream`) qu'une seule interface obèse obligeant un composant à implémenter des méthodes inutiles.
5. **DIP (Dependency Inversion Principle - Inversion des Dépendances)** :
   - Les modules de haut niveau (règles métier pures) ne doivent pas dépendre des modules de bas niveau (requêtes SQL, ORM, client HTTP). Les deux doivent dépendre d'abstractions (interfaces).

---

## 2. La Clean Architecture & La Règle Fondamentale de Dépendance

```
┌─────────────────────────────────────────────────────────────┐
│    FRAMEWORKS & DRIVERS (Détails externes)                  │
│    PostgreSQL, Express, NestJS, Next.js, Redis, AWS SDK     │
│   ┌─────────────────────────────────────────────────────┐   │
│   │   INTERFACE ADAPTERS (Adaptateurs)                  │   │
│   │   Controllers, API Gateways, Presenters, Repositories│  │
│   │   ┌─────────────────────────────────────────────┐   │   │
│   │   │   USE CASES (Règles Métier Applicatives)    │   │   │
│   │   │   CreateOrderUseCase, TransferFundsService  │   │   │
│   │   │   ┌─────────────────────────────────────┐   │   │   │
│   │   │   │   ENTITIES (Règles Métier Domaine)  │   │   │   │
│   │   │   │   Order, Customer, Money, Account   │   │   │   │
│   │   │   └─────────────────────────────────────┘   │   │   │
│   │   └─────────────────────────────────────────────┘   │   │
│   └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                             ▲
                             │ Les dépendances de code pointent
                             │ UNIQUEMENT vers l'intérieur !
```

### La Règle d'Or de Dépendance (The Dependency Rule)
> **Toutes les dépendances de code source doivent pointer exclusivement vers l'intérieur, en direction des règles métier de haut niveau.**

- Rien dans les cercles intérieurs (*Entities, Use Cases*) ne doit importer ou connaître l'existence de quoi que ce soit situé dans les cercles extérieurs (*ORM Prisma, TypeORM, Express, React*).
- **La base de données et le web sont des détails** : Vous devez pouvoir remplacer PostgreSQL par MongoDB ou passer d'une API REST à du gRPC sans changer une seule ligne de code dans vos *Use Cases* et vos *Entities*.

---

## 3. Stratégies de Packaging du Code (Simon Brown)

1. **Package by Layer (Par couche technique)** : `controllers/`, `services/`, `repositories/`.  
   *Défaut senior* : Masque le domaine métier et encourage les raccourcis où les contrôleurs appellent directement la base de données.
2. **Package by Feature (Par fonctionnalité)** : `orders/`, `users/`, `billing/`.  
   *Amélioration* : Regroupe par cas d'usage, mais mélange parfois persistance et logique pure au même niveau.
3. **Package by Component (Par composant - Recommandé)** :  
   Encapsule l'intégralité d'un sous-domaine derrière une interface publique unique. L'accès aux tables et modèles internes est privé au composant.

---

## 4. Conception de Microservices & Systèmes Distribués (Sam Newman)

### A. La Règle d'Or de l'Indépendance
> *"Pouvez-vous modifier et déployer votre service sans avoir à modifier ou déployer un autre service en même temps ?"*  
> Si la réponse est non, vous n'avez pas de microservices : vous avez un **monolithe distribué** (le pire des deux mondes).

### B. Principes Clés d'une Architecture Microservices Réussie
1. **Monolith First (Le Monolithe Modulaire en premier)** :  
   Toujours commencer par un monolithe modulaire propre avec des frontières de code strictes (*Bounded Contexts* du DDD). Il est infinitely plus simple de scinder un monolithe bien conçu en microservices plus tard que de recoller un réseau de microservices mal découpés.
2. **Database per Service (Une Base par Service)** :  
   Chaque microservice doit être l'unique propriétaire de sa base de données. L'accès direct d'un service à la base d'un autre service est formellement interdit (cause n°1 de couplage fatal).
3. **Transactions Distribuées & Le Pattern Saga** :  
   Proscrire les verrous distribués à deux phases (2PC / Two-Phase Commit). Utiliser le patron **Saga** : une succession de transactions locales où chaque service met à jour ses données et publie un événement. Si une étape échoue, des transactions compensatoires annulent les actions précédentes.
4. **Chorégraphie vs Orchestration** :  
   - *Orchestration* : Un service coordinateur appelle les autres. Risque de devenir un "Dieu" monolithique.
   - *Chorégraphie (Event-Driven)* : Les services réagissent de manière asynchrone aux événements (Kafka, RabbitMQ, SQS) sans se connaître.
5. **Loi de Postel (Tolerant Reader)** :  
   *"Soyez strict dans ce que vous émettez, et tolérant dans ce que vous recevez."*  
   Un service consommateur ne doit désérialiser que les champs dont il a strictement besoin pour ne pas casser lorsque le producteur ajoute de nouveaux attributs dans le payload.
