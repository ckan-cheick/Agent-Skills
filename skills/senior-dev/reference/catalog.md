# Senior-Dev Catalog - Index des Sous-Domaines et Capacités
# Format: nom | sous-domaine | description

craftsmanship-clean-code-core | clean-code-craftsmanship | Principes fondamentaux du Clean Code d'Uncle Bob, règle du Boy Scout, Broken Window Theory et responsabilité professionnelle.
craftsmanship-meaningful-names | clean-code-craftsmanship | Règles de nommage expressif : révéler l'intention, vocabulaire du domaine (Ubiquitous Language), élimination des préfixes et désinformation.
craftsmanship-functions-design | clean-code-craftsmanship | Conception de fonctions d'élite : SRP, Stepdown Rule, niveau d'abstraction unique, arguments minimaux, pas d'effets secondaires et CQS.
craftsmanship-law-of-demeter | clean-code-craftsmanship | Encapsulation stricte, Loi de Déméter (ne parler qu'à ses amis directs) et élimination des accidents de train (Train Wrecks).
craftsmanship-error-handling-null | clean-code-craftsmanship | Gestion d'erreurs moderne : exceptions non vérifiées, types Result, bannissement du retour ou du passage de null.
craftsmanship-tdd-and-simple-design | clean-code-craftsmanship | Critères F.I.R.S.T. des tests unitaires, 3 lois du TDD et les 4 règles de conception simple de Kent Beck.
software-design-complexity-nature | software-design-deep-modules | Définition de la complexité selon John Ousterhout : Change Amplification, Cognitive Load et Unknown Unknowns.
software-design-deep-vs-shallow | software-design-deep-modules | Le concept fondamental d'Ousterhout : concevoir des Modules Profonds (Deep Modules) à interface simple masquant une logique riche.
software-design-clean-code-critiques | software-design-deep-modules | Critiques pragmatiques du Clean Code : piège du sur-découpage, colocation de la logique (Carson Gross / HTMX) et clarté de débogage.
software-design-tactical-vs-strategic | software-design-deep-modules | Danger de la Tornade Tactique vs Programmation Stratégique (investir 10-20% de son temps dans l'amélioration continue).
software-design-modern-fundamentals | software-design-deep-modules | Principes de Matt Pocock : valeur du code à l'ère de l'IA, coutures d'intégration (Seams) et boucles de rétroaction strictes.
architecture-solid-modern | clean-architecture-solid | Principes S.O.L.I.D. revisités : SRP (un seul acteur), OCP par polymorphisme, LSP, ISP fin et Inversion des Dépendances (DIP).
architecture-clean-architecture-rule | clean-architecture-solid | Structure en cercles concentriques (Entities, Use Cases, Adapters, Frameworks) et règle absolue de dépendance vers l'intérieur.
architecture-packaging-strategies | clean-architecture-solid | Stratégies d'organisation du code : Package by Component vs Layer vs Feature (Simon Brown).
architecture-microservices-guidelines | clean-architecture-solid | Conception de microservices selon Sam Newman : règle d'or d'indépendance, Monolith First, Database per Service et Sagas distribuées.
backend-8-senior-rules | backend-databases-apis-permissions | Les 8 règles backend : coder le chemin d'échec d'abord, schéma avant le code, observabilité, pas de mensonges entre services, idempotence, code simple.
backend-7-database-laws | backend-databases-apis-permissions | Les 7 lois des bases de données : profil de charge (Read vs Write), source unique de vérité, tests de restauration réels, latences P95/P99.
backend-api-design-standards | backend-databases-apis-permissions | Conception d'APIs RESTful de niveau senior (noms au pluriel, verbes stricts, codes HTTP, pagination obligatoire) vs GraphQL vs gRPC.
backend-permission-architecture | backend-databases-apis-permissions | Architecture de contrôle d'accès : faillite du rôle simple, modèle action:resource, RBAC vs ABAC dynamique.
backend-large-scale-file-upload | backend-databases-apis-permissions | Architecture d'upload de fichiers à fort volume via URLs pré-signées S3 directes et workers asynchrones.
frontend-15-mental-models | frontend-mastery-codebase | Les 15 modèles mentaux frontend : Critical Rendering Path, Core Web Vitals (LCP/INP/CLS), Caching HTTP, Code Splitting, X-Ray UI.
frontend-state-management-essential | frontend-mastery-codebase | Règle d'or de l'état : distinction stricte entre état essentiel et état dérivé calculé, immutabilité et pattern Reducer.
frontend-large-codebase-navigation | frontend-mastery-codebase | Méthode d'exploration d'un projet de 100k+ lignes sans doc : repérage des routes, traçage du flux de données de bout en bout et bac à sable local.
frontend-senior-writing-habits | frontend-mastery-codebase | Habitudes de production : Definition of Done, automatisation du style (Oxlint/ESLint), ADRs et refactoring d'opportunité.
system-design-4-steps-framework | system-design-scale | Le framework en 4 étapes de System Design : besoins fonctionnels/non-fonctionnels, estimations préalables, conception haut niveau, goulots.
system-design-scaling-path | system-design-scale | Les 7 stades de passage à l'échelle : de 1 serveur à 10+ millions d'utilisateurs (Stateless, Read Replicas, Redis Cache-Aside, Sharding, Kafka).
system-design-case-studies | system-design-scale | Cas d'études concrets décortiqués : Streaming musical (Spotify), Réservation avec verrouillage (Booking), Messagerie WebSockets (WhatsApp).
ai-engineering-vibe-coding-trap | ai-coding-deslopping | Piège du Vibe Coding, dérive de la Dette de Vérification (Werner Vogels), boucle d'erreur récursive et perte de compétence de débogage.
ai-engineering-slop-analysis | ai-coding-deslopping | Analyse empirique du Code Slop produit par les IA : verbosité 2.3x, bugs majeurs 1.4x, duplication +81% (rapport GitClear et SlopCodeBench).
ai-engineering-deslopping-protocol | ai-coding-deslopping | Méthodes de De-Slopping : suppression du code mort, fusion en Deep Modules et règles anti-slop automatisées.
ai-engineering-security-supply-chain | ai-coding-deslopping | Sécurité des prompts : minimisation des données, données synthétiques et prévention des attaques par Slop Squatting (paquets hallucinés).
career-4-steps-senior-staff | senior-mindset-leadership | Les 4 piliers pour devenir Senior/Staff : problèmes à fort impact, tenue d'un Brag Document, proactivité et visibilité transverse.
career-engineering-culture-vercel | senior-mindset-leadership | Leadership technique selon Lindsey Simon (Vercel) : capacité à se débloquer et à débloquer les autres, codification de skills, parité IC/Management.
career-foundations-sustainable | senior-mindset-leadership | Maîtrise des fondamentaux durables (mémoire, concurrence, protocoles) et gestion de la productivité comme un marathon.
