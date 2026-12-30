# Checklist de Préparation au Lancement Produit (Product Readiness)

> Cette checklist accompagne le cycle de vie complet du produit, du brainstorming initial jusqu'au déploiement général (GA).

---

## Phase 1 : Cadrage & Idéation (Brainstorming)
- [ ] Le problème a été formalisé sous la forme *"Comment pourrions-nous..."*.
- [ ] Une session de divergence (Crazy Eights ou Brainwriting) a produit au moins 30 pistes brutes.
- [ ] La méthode de l'inversion (Worst Possible Idea) a été menée pour anticiper les dérives.
- [ ] 3 solutions candidates ont été sélectionnées par Dot-Voting pondéré.
- [ ] Une seule hypothèse a été retenue via la matrice Valeur x Complexité.

---

## Phase 2 : Filtrage Anti-Fake & Découverte Utilisateur
- [ ] Au moins 5 entretiens "The Mom Test" ont été conduits sans jamais pitcher la solution.
- [ ] Les solutions de contournement existantes (fichiers Excel, hacks, outils tiers) ont été décortiquées.
- [ ] La grille Anti-Fake a validé les 10 critères éliminatoires (10/10 OUI).
- [ ] Le canevas de proposition de valeur affiche un ratio Gain/Pain $> 10\times$.

---

## Phase 3 : Spécification & PRD
- [ ] Le PRD canonique est rédigé selon le template officiel.
- [ ] La section "Non-Goals" (ce qu'on ne fait PAS) est actée et validée par les parties prenantes.
- [ ] Les User Stories sont formalisées en syntaxe Gherkin (Given / When / Then).
- [ ] Une métrique de succès primaire (North Star) et une contre-métrique de garde-fou sont définies.
- [ ] Les états limites (Empty State, Offline, Erreur serveur 500, Timeout) sont spécifiés.

---

## Phase 4 : Craft, UX & Finition Technique (Smallest Slice)
- [ ] Découpage en tranches verticales complètes (DB + API + UI) livrables en moins de 48 heures chacune.
- [ ] Latence perçue : Toutes les interactions courantes répondent en moins de 100 ms (Optimistic UI).
- [ ] Affordance de Don Norman : L'interface empêche physiquement la saisie d'états incohérents.
- [ ] Si IA/LLM : Modèle routé intelligemment (petit modèle pour les tâches simples), streaming actif (TTFT $< 300\text{ ms}$), fallback prévu.
- [ ] Les services non différenciants (Auth, Stripe, Emails) s'appuient sur des tiers fiables (Buy over Build).

---

## Phase 5 : Instrumentation & Mesure
- [ ] PostHog / Mixpanel / télémétrie interne configuré dès le premier commit.
- [ ] Tracking des événements d'activation (ex: `first_invoice_sent`, `export_completed`).
- [ ] Taux d'abandon mesuré à chaque étape du funnel.
- [ ] Journalisation des erreurs critiques et alertes Sentry actives.

---

## Phase 6 : Déploiement & Décision Post-Lancement
- [ ] Test de Dogfooding interne réussi par l'équipe pendant 48 heures.
- [ ] Déploiement progressif sous Feature Flag auprès de la cohorte bêta (10 utilisateurs).
- [ ] Bilan à J+7 : La métrique de succès cible est-elle atteinte ?
- [ ] Décision formelle : **Généraliser (GA) / Itérer / Tuer la fonctionnalité (Kill)**.
