# SaaS UI/UX et dashboards

> Valeurs de référence, à adapter au projet. Les signatures de l'AI slop propres aux dashboards sont aussi dans `ia-slop-et-erreurs.md` §2.

## 1. Structure générale

| Règle | Valeurs |
|---|---|
| **Sidebar = colonne vertébrale** du produit : navigation globale, profil, sélecteur d'espace de travail ; liens regroupés par pertinence, icône claire + titre court ; liens rares (Facturation, Équipe, Aide) **en bas ou dans un popover** au clic sur la carte de compte | Icônes alignées sur la hauteur de ligne (**24 px**) ; sidebar rétractable ; pas 15 liens à plat (Dub, Linear, WorkOS, Vercel, Stripe) |
| **Vue principale en grille 2 × 2** ; **coin supérieur gauche = donnée ou action n° 1** | L'œil commence en haut à gauche |
| **3 niveaux de lecture** (divulgation progressive) | **Niveau 1** résumé / KPIs / alertes (lisible en 1 s) → **Niveau 2** vues filtrées, onglets, graphiques détaillés → **Niveau 3** données brutes (modale, tiroir, sous-page). « Quand tout est visible, rien n'est visible » (Linear, Stripe) |
| **Densité** : échelle typographique réduite | Titres **24 px maximum** ; corps **13–14 px** ; légendes **12 px minimum**, jamais 10 px. Pas de titres de 48 px |
| **Vocabulaire constant** | 1 seul terme par action (toujours « Delete » **ou** « Remove ») ; hauteurs d'inputs/boutons standardisées (**36, 40 ou 44 px**) |
| **4 piliers d'un dashboard** | Listes/tableaux, cartes/KPIs, saisies (formulaires), onglets de navigation |

## 2. Tableaux

- **Chiffres, montants, pourcentages alignés à droite** (unités sous unités). **3 à 4 colonnes** par vue principale.
- Textes longs **tronqués** (points de suspension) ; statuts répétés → **badges/puces** à couleur sémantique ; actions secondaires dans un menu `...` ou un badge cliquable (WorkOS).
- **Actions groupées (*bulk*)** : case à cocher par ligne (**≥ 20 × 20 px**, 32 px sur mobile) ; une **barre flottante** apparaît dès qu'un élément est sélectionné (Supprimer, Archiver, Exporter) : Gmail, Dub.
- **Filtres en puces amovibles** (bouton `x` par puce) au-dessus du tableau ; **vues sauvegardées** sous forme d'onglets (Linear, Dub, Shopify). Toujours indiquer le nombre de filtres appliqués.
- **Pagination explicite** pour tableaux métier et d'administration : **10, 25, 50, 100** par page ; « Showing 1-25 of 1,248 items ». Le défilement infini empêche d'atteindre le pied de page, la sélection groupée et le partage d'URL (Stripe, WorkOS).
- **Données en direct vs stables** : rafraîchissement live **réservé** aux statuts urgents, alertes, indicateurs de présence ; le reste est fixe, avec un bouton « Refresh » ou un intervalle fixe. Sinon le dashboard ressemble à une machine à sous (Shopify Live View).

## 3. KPIs et graphiques

- Carte KPI : **chiffre clair + variation (badge `+12 %` vert / `-5 %` rouge) + sparkline de 20 à 40 px**, en grille réduite 2 × 2. Pas de graphique complet avec axes dans un module de 150 px.
- **Graphiques interactifs** : ligne de visée verticale et infobulle **sans délai (0 ms)** avec date, valeur précise et comparaison à la période précédente ; point ou barre survolé mis en valeur (PostHog, Vercel Analytics, Stripe).
- **Contradiction (arbitrage) :** graphiques riches (boursiers, zones, jauges, heatmaps) **ou** forme la plus simple. **Arbitrage :** valeur + sparkline sur le dashboard ; graphiques complexes réservés aux vues d'analyse dédiées.

## 4. Overlays, confirmations, états

| Contenu | Composant | Détail |
|---|---|---|
| Filtres rapides, menu profil, options d'affichage | **Popover** (non bloquant) | On peut cliquer à côté sans conséquence |
| Création d'élément, formulaire court | **Modale** | Fond assombri **50–70 %**, largeur **400–600 px**, validation (« Create ») ou annulation (« Cancel ») explicites ; options avancées en accordéon |
| Édition complète, réglages larges | **Page ou tiroir** | Bouton retour / fil d'Ariane |
| Action réussie (lien copié, sauvegarde, création) | **Toast de 2 à 3 s** en coin inférieur, 0 clic pour le fermer | Dub, Linear, Vercel, Supabase |
| Suppression irréversible (base de données, abonnement, purge) | **Friction éthique** | Taper le nom de la ressource (« Type 'DELETE' ») ou bouton à **maintien de 2 s** ; GitHub, Vercel |
| Données vides | **État vide** | 1 message rassurant + 1 illustration/icône + 1 bouton d'action direct (« Créer un premier lien ») |
| Chargement | **Skeleton** | Blocs neutres aux dimensions finales, effet de balayage en boucle de **1,5 s** (Linear, Vercel, GitHub, LinkedIn) |
| Action instantanée (supprimer, marquer comme lu) | **Interface optimiste** | Mise à jour à **0 ms** ; si le réseau échoue, annuler + toast d'erreur (Gmail, Linear) |

## 4. Formulaires

- **Validation en ligne à la perte de focus** (*on blur*) : bordure rouge de 1 px + message sous le champ ; bouton de soumission géré dynamiquement ; **mise en forme automatique** pendant la frappe (espaces tous les 4 chiffres d'une carte, téléphone, devise) : Stripe, Linear.
- **Valeurs par défaut intelligentes** : 1 valeur pertinente pré-sélectionnée couvrant **80 %** des cas (fuseau horaire, devise, rôle fréquent) ; paramètres rares dans « options avancées » ; masques de saisie (Stripe Checkout, Cal.com).
- Aide contextuelle : icône `(?)` ou `(i)` + infobulle au survol (**100–200 ms** de délai, **1 à 2 phrases**) à côté des termes techniques et des règles de calcul de KPIs (WorkOS, Stripe, PostHog) ; pas de longues descriptions permanentes.

## 5. Raccourcis et onboarding

- **Palette de commandes `Cmd/Ctrl + K`** (Linear, Vercel, Raycast, Supabase) : navigation, recherche, actions ; réponse **< 100 ms** ; combinaison de touches affichée à droite de chaque action. Accélère la navigation de ×3 à ×5.
- **Onboarding progressif** : **1 infobulle** à la fois vers l'action n° 1, ou une petite checklist discrète (« 2/4 steps completed ») ; jamais une modale à 6 puces (Duolingo, Notion).

## 6. Tarification SaaS

**3 cartes maximum** (Starter, Pro, Enterprise) ; **prix mensuel en grand**, nom de la formule en plus petit ; gain annuel affiché (« Save 20 % ») ; ce que le plan supérieur ajoute (Resend, Supabase, Vercel). 5 colonnes = paralysie (loi de Hick). Pas d'astérisque qui cache le prix.

## 7. Contradictions

- **Cartes à bordure fine ou fonds sans bordure** : bordure de 1 px sur fond blanc/off-white **ou** séparation par la seule couleur de fond. **Arbitrage :** peu de bordures (1 à 2) ; sinon séparer par fond.
- **Onglets encastrés** : standard shadcn **ou** réservés aux bascules locales (Preview / Code), jamais à la navigation principale entre pages. **Arbitrage :** onglets soulignés ou sidebar pour naviguer.

## 8. Checklist dashboard

☐ Sidebar structurée, liens rares en bas ☐ 2 × 2, donnée n° 1 en haut à gauche ☐ 3 niveaux de lecture ☐ Tableaux : 3–4 colonnes, chiffres à droite, badges, `...` ☐ Bulk actions et chips de filtres ☐ Pagination explicite ☐ KPIs : valeur + variation + sparkline ☐ Toasts, états vides, skeletons, UI optimiste ☐ Friction éthique sur le destructif ☐ Validation on blur, valeurs par défaut ☐ Cmd+K ☐ Titres ≤ 24 px, corps 13–14 px, aucun texte ≤ 10 px
