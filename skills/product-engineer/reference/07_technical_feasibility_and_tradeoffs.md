# 07. Faisabilité Technique & Arbitrages Produit-Tech

> Idée défendue par Kent C. Dodds, reformulée : construire la bonne chose (*build the right thing*) est infiniment plus important que de bien construire une chose inutile (*build the thing right*). Une mauvaise architecture pour un produit adoré se réécrit ; une architecture parfaite pour un produit dont personne ne veut part à la corbeille.

---

## 1. La Loi d'Or de Don Norman : L'Erreur Utilisateur N'Existe Pas

En ingénierie produit, chaque fois qu'un utilisateur clique au mauvais endroit, saisit des données invalides ou quitte le parcours frustré, la responsabilité incombe **au design de l'interface et aux affordances du système**, jamais à l'utilisateur.

```
┌────────────────────────────────────────────────────────────────────────┐
│ MAUVAISE ATTITUDE D'INGÉNIEUR :                                        │
│ "L'utilisateur est idiot, il n'a pas lu la documentation."             │
│                                                                        │
│ ATTITUDE DU PRODUCT ENGINEER :                                         │
│ "Si l'utilisateur a pu se tromper, c'est que l'interface permettait    │
│  l'erreur. Comment rendre l'état invalide impossible par construction?"│
└────────────────────────────────────────────────────────────────────────┘
```

### Principes d'Affordance et de Défense dans l'UI :
1. **Rendre les erreurs impossibles** : Désactiver les états incohérents plutôt que d'afficher un popup d'erreur rouge après coup.
2. **Tolérance aux formats** : Parser intelligemment les numéros de téléphone, IBAN ou montants quelle que soit la ponctuation ou les espaces saisis par l'utilisateur.
3. **Actions Réversibles** : Préférer le bouton "Annuler" (*Undo*) pendant 5 secondes plutôt qu'un dialogue de confirmation bloquant ("Êtes-vous sûr ?") qui dégrade la fluidité.

---

## 2. Le Découpage Vertical de Kent C. Dodds (*Vertical Slicing*)

L'ingénierie classique découpe par couches technologiques horizontales, ce qui produit un effet tunnel catastrophique.

```
DÉCOUPAGE HORIZONTAL TRADITIONNEL (À PROSCRIRE) :
┌────────────────────────────────────────────────────────────────┐
│ Semaine 1 : Schéma de BDD complet et migrations complexes      │ ◄── 0 valeur livrée
├────────────────────────────────────────────────────────────────┤
│ Semaine 2 : API REST complète avec 15 endpoints CRUD           │ ◄── 0 valeur livrée
├────────────────────────────────────────────────────────────────┤
│ Semaine 3 : Pages React et composants de présentation           │ ◄── 0 valeur livrée
├────────────────────────────────────────────────────────────────┤
│ Semaine 4 : Câblage et tests d'intégration... Bugs en pagaille │ ◄── Retard garanti
└────────────────────────────────────────────────────────────────┘

DÉCOUPAGE VERTICAL DU PRODUCT ENGINEER (MANDATAIRE) :
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  Tranche 1   │ │  Tranche 2   │ │  Tranche 3   │
│ (Jour 1 & 2) │ │ (Jour 3 & 4) │ │ (Jour 5 & 6) │
│              │ │              │ │              │
│   [  UI  ]   │ │   [  UI  ]   │ │   [  UI  ]   │ ◄── Livrable et testable
│   [  API ]   │ │   [  API ]   │ │   [  API ]   │     avec de vrais
│   [  DB  ]   │ │   [  DB  ]   │ │   [  DB  ]   │     utilisateurs tous
└──────────────┘ └──────────────┘ └──────────────┘     les deux jours !
 Cas d'usage :    Cas d'usage :    Cas d'usage :
 Créer facture    Envoi email      Paiement CB
```

---

## 3. L'Arbitrage "Build vs Buy" (Acheter vs Développer)

Pour un produit en phase de validation ou de forte croissance, **chaque heure de dev passée à réinventer la roue est du gaspillage de capital**.

| Périmètre Fonctionnel | Choix par Défaut du Product Engineer | Justification |
| :--- | :--- | :--- |
| **Authentification & Session** | **Acheter** (Clerk, Supabase Auth, Auth0) | Sécurité critique, MFA, OAuth, réinitialisation de mot de passe = 2 mois d'ingénierie sans valeur différenciante. |
| **Facturation & Abonnements** | **Acheter** (Stripe Checkout, Lemon Squeezy) | Gestion de la TVA internationale, conformité bancaire, factures légales. |
| **Envoi d'emails transactionnels**| **Acheter** (Resend, Postmark) | Délivrabilité, DKIM/SPF, templates React-email prêts à l'emploi. |
| **Recherche & Filtrage** | **Acheter** (Algolia, Meilisearch) | Typo-tolerance, faceted search, zéro infrastructure à gérer. |
| **Cœur Métier Différenciateur**| **DÉVELOPPER EN INTERNE** | C'est l'unique raison d'être de l'entreprise. |

---

## 4. La Dette Technique comme Levier Stratégique

La dette technique n'est pas un péché mortel : c'est un **emprunt financier contracté sciemment pour accélérer la découverte du marché**.

```
DETTE TECHNIQUE SÉLECTIVE (Bonne pratique) :
- Écrire du code simple, sans abstraction prématurée.
- Hardcoder des configurations plutôt que de bâtir un moteur de règles dynamique.
- Utiliser un cron job toutes les 10 minutes au lieu d'une architecture d'événements Kafka temps réel.
- Condition d'acceptation : Noter la dette dans un fichier `DEBT.md` avec une condition de remboursement (ex: "Refactorer quand nous dépasserons 5 000 requêtes/jour").
```
