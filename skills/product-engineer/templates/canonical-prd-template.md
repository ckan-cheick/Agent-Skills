# Product Requirement Document (PRD) — [Nom du Produit / de la Fonctionnalité]

> **Auteur(s)** : [Nom du Lead Product Engineer / Fondateur]  
> **Date de Création** : [AAAA-MM-JJ] | **Dernière Mise à Jour** : [AAAA-MM-JJ]  
> **Statut** : [ ] Brouillon | [ ] En Revue Critique | [ ] Validé (Go Dev) | [ ] En Production  
> **Version Cible** : [v1.0-MVP / v1.1]

---

## 1. Résumé Exécutif & Pitch en Une Phrase

> **En une phrase** : Pour `[Cible précise]`, `[Nom du Produit]` est un(e) `[Catégorie de produit]` qui `[Résout le problème spécifique / apporte le gain 10x]` sans `[Friction principale des solutions alternatives]`.

### Objectif Business Principal
- `[Indiquer l'objectif business vérifiable : ex: Convertir 10% des inscrits gratuits en payants en 30 jours, ou réduire le temps de traitement de 4h à 5min]`.

---

## 2. Le Problème Réel & Preuves du Terrain (Evidence-Based Problem)

### Description de la Douleur Actuelle
- Quel est le calvaire quotidien de l'utilisateur ?
- `[Détailler la situation concrète : perte de temps, perte financière, stress, risque d'erreur critique]`.

### Preuves Factuelles Recueillies (Anti-Fake Evidence)
- **Citations directes d'utilisateurs** (issues d'entretiens Mom Test réels) :
  - *"..."* — Utilisateur A (Rôle, Entreprise)
  - *"..."* — Utilisateur B (Rôle, Entreprise)
- **Solutions de contournement actuelles observées** (Google Sheet, scripts manuels, exports CSV, etc.) :
  - `[Décrire comment ils bricolent aujourd'hui pour survivre sans votre solution]`.
- **Dépense actuelle estimée** (en temps ou en €) :
  - `[ex: 15 heures/semaine par collaborateur = ~1 200 €/mois de coût caché]`.

---

## 3. Ce que nous NE construisons PAS (Non-Goals & Anti-Périmètre)

> **IMPORTANT** : Cette section est le rempart le plus crucial contre le Scope Creep. Tout ce qui n'est pas expressément dans le périmètre V1 est formellement interdit de développement.

1. **NON-GOAL 1** : `[ex: Pas de gestion de multi-devises en V1 (uniquement EUR)]`.
2. **NON-GOAL 2** : `[ex: Pas d'application mobile native (uniquement Web responsive PWA)]`.
3. **NON-GOAL 3** : `[ex: Pas d'automatisation IA autonome (l'utilisateur valide chaque étape manuellement)]`.
4. **NON-GOAL 4** : `[ex: Pas d'importation depuis les outils concurrents en v1]`.

---

## 4. Personas Cibles & Scénarios Clés

### Persona Principal
- **Nom fictif** : `[ex: Thomas, Développeur Freelance Indépendant]`
- **Contexte** : `[ex: Facture 5 à 10 clients par mois, déteste la paperasse administrative, utilise Mac et Chrome]`.
- **Niveau technique** : `[Élevé / Intermédiaire / Débutant complet]`.

### Scénario Idéal Pas-à-Pas (Happy Path)
1. **Déclencheur** : `[L'utilisateur termine une mission client et doit encaisser son règlement]`.
2. **Action 1** : `[Il se connecte et clique sur "Créer une facture express"]`.
3. **Action 2** : `[Il tape le montant et choisit le client préenregistré en 2 clics]`.
4. **Action 3** : `[Il clique sur "Envoyer le lien de paiement"]`.
5. **Résultat immédiat** : `[Le client reçoit un lien Stripe par SMS et règle en 30 secondes]`.

---

## 5. Métriques de Succès & Contre-Métriques (Guardrails)

| Type de Métrique | Indicateur Clé (KPI) | Cible V1 (Seuil de Réussite) |
| :--- | :--- | :--- |
| **Métrique Primaire (North Star)** | Taux d'utilisateurs complétant le flux principal lors de leur première session | $\ge 70\%$ des inscrits |
| **Métrique de Rétention** | Utilisation répétée à J+14 (Cohort Retention) | $\ge 40\%$ reviennent créer une 2e facture |
| **Contre-Métrique 1 (Qualité)** | Taux de tickets de support ou signalements de bugs | $< 3\%$ des sessions |
| **Contre-Métrique 2 (Performance)**| Temps de réponse API p95 sur l'action critique | $< 300\text{ ms}$ |

---

## 6. Spécifications Fonctionnelles & User Stories (Gherkin)

### User Story 1 : `[Nom de la fonctionnalité clé]`
- **En tant que** `[Persona]`
- **Je veux** `[Accomplir cette action spécifique]`
- **Afin de** `[Obtenir ce bénéfice immédiat]`

```gherkin
Scénario : [Nom du cas nominal]
  ÉTANT DONNÉ QUE [Contexte initial et état du système]
  QUAND [L'utilisateur effectue cette action précise]
  ALORS [Le système produit ce résultat immédiat et vérifiable]
  ET [Cet événement secondaire est déclenché]

Scénario : [Nom du cas d'erreur / exception]
  ÉTANT DONNÉ QUE [Contexte avec anomalie ou perte réseau]
  QUAND [L'utilisateur tente l'action]
  ALORS [Le système affiche ce message d'erreur bienveillant et actionnable]
  ET [Aucune donnée corrompue n'est enregistrée en base]
```

---

## 7. Gestion des États Limites & Cas d'Erreur (Edge Cases)

- **État Vide (*Empty State*)** : 
  - Que voit l'utilisateur lors de sa toute première connexion ?
  - `[ex: Illustration élégante avec un gros bouton d'action primaire "Créer votre première facture en 45 secondes" et un exemple prérempli en filigrane]`.
- **Perte de Connectivité Réseau** :
  - `[ex: L'interface sauvegarde le brouillon en LocalStorage et affiche un bandeau discret "Mode hors-ligne - Sauvegardé en local"]`.
- **Erreur Serveur (500) ou Timeout Fournisseur Tiers** :
  - `[ex: Toast d'erreur explicite avec bouton "Réessayer sans recharger la page", et log automatique dans Sentry]`.

---

## 8. Architecture Technique & Choix de Composants

- **Frontend** : `[ex: Next.js App Router, Tailwind CSS, Shadcn UI]`
- **Backend & Données** : `[ex: Node.js / Hono, PostgreSQL hébergé sur Supabase/Neon, Drizzle ORM]`
- **Services Tiers (Build vs Buy)** :
  - Authentification : `[Clerk / Supabase Auth]`
  - Paiement : `[Stripe Connect]`
  - Emails : `[Resend]`
- **Tranches Verticales d'Implémentation (Slices)** :
  - *Tranche 1 (Jours 1-2)* : Formulaire basique + création BDD + affichage liste.
  - *Tranche 2 (Jours 3-4)* : Génération du lien de paiement et intégration Stripe.
  - *Tranche 3 (Jours 5-6)* : Envoi d'email et gestion des reçus.

---

## 9. Plan de Déploiement & Validation Terrain

```
┌─────────────────────────────────────────────────────────────────────────┐
│ ÉTAPE 1 : Spike Technique & Prototype Interactif (Jours 1 à 3)         │
│ Valider le parcours avec 3 utilisateurs cibles en partage d'écran.      │
│                                                                         │
│ ÉTAPE 2 : Dogfooding Interne (Jour 4)                                   │
│ L'équipe utilise le produit sur ses propres flux réels.                 │
│                                                                         │
│ ÉTAPE 3 : Bêta Privée (Jours 5 à 10)                                    │
│ Déploiement auprès de 10 clients sélectionnés (onboarding manuel en visio)│
│                                                                         │
│ ÉTAPE 4 : Évaluation des Métriques & Décision (Jour 14)                 │
│ Analyse des chiffres réels vs seuils de la section 5. Décision Go/Pivot.│
└─────────────────────────────────────────────────────────────────────────┘
```
