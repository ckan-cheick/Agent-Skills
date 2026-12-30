# Navigation, composants UI et formulaires web

> Valeurs de référence, à adapter au projet.

## 1. Navigation

| Règle | Valeurs |
|---|---|
| **Logo à gauche, liens à droite (ou au centre)**, style typographique nettement distinct entre le logo et les liens | **9 sites sur 10** (90 %) l'utilisent ; **une seule ligne** ; pas de logo à droite ni de navigation en bas de page (Airbnb, Zillow, Expedia, Stripe) |
| **Bouton « Accueil » textuel** en plus du logo cliquable | 1 lien « Home » : une part importante du grand public ne sait pas que le logo ramène à l'accueil |
| **État actif** | Au moins **1 signal** : couleur, gras, trait sous le lien, fond ou icône (Dub, Linear, WorkOS, Vercel) |
| **Navigation primaire / secondaire** | Séparer les liens de contenu (au centre/à gauche) des actions (« Connexion », « S'inscrire ») isolées à droite ; transformer l'action prioritaire en **bouton CTA** |
| **Menus déroulants** | Chevron (v) à côté de l'intitulé qui ouvre un sous-menu, pour le distinguer d'un lien direct |
| **Aperçus dans les menus** | Cartes d'aperçu de **120 à 200 px** (Intercom, Pipe, Klaviyo) |
| **Nombre de liens** | **5 à 7** au premier niveau (lois de Hick et Miller) |
| **Hamburger** | **0** sur desktop quand la largeur permet d'afficher les liens ; réservé aux écrans étroits (économise 1 à 2 clics) |
| **Onglets** | **Soulignés** ou sidebar pour naviguer entre pages ; les onglets **encastrés** (shadcn *Inset Tabs*) sont réservés aux bascules locales (Aperçu / Code), **0 %** pour la navigation principale |
| **Pied de page** | **4 à 6 colonnes** thématiques |
| **Sidebar** | Voir `saas-dashboards.md` |

## 2. Boutons

- **Anatomie** : rembourrage horizontal = **2×** le vertical (12 / 24 px, ou 16 / 32 px) ; hauteur **40 à 48 px** sur desktop, **52 à 64 px** sur mobile ; texte **14–16 px**, graisse **Semibold 600** ou **Bold 700**, léger élargissement du lettrage.
- **4 à 5 états à maquetter** : défaut ; **survol** (contraste/brillance accru ou nuance changée, jamais effacé ni transparent) ; **enfoncé** (légèrement plus sombre) ; **désactivé** (gris neutre désaturé, opacité **40–50 %**) ; **chargement** (mini-spinner dans le bouton, dimensions inchangées).
- **Hiérarchie** : CTA principal = **fond plein à 100 %** en couleur d'accent unique ; **ghost** réservé aux actions secondaires ou d'annulation, à côté d'un CTA plein. (Contradiction : bannir les ghost partout **ou** les garder en secondaire à côté d'un plein. **Arbitrage :** jamais pour l'action principale ; admis en secondaire.)
- **Libellés explicites** (« See Pricing », « Book a Demo »).
- **Curseur `pointer`** conservé.

## 3. Cartes, tableaux, overlays

- **Mise à plat** : **0 carte surélevée inutile** sur les sections de présentation ; séparer par padding, taille, graisse.
- **Une action principale par carte ou par ligne** ; le reste dans un menu `...`, un badge cliquable ou un popover (WorkOS, Stripe).
- **Overlays** : **popover** (non bloquant, fermeture au clic extérieur) pour filtres rapides et menu profil ; **modale** (fond **50–70 %**, largeur **400–600 px**, deux boutons explicites : « Valider » plein et « Annuler » neutre/ghost) pour création et formulaire court ; **tiroir ou page** pour un contexte large ; options avancées repliées dans un accordéon.
- **Toasts de 2 à 3 s** en coin inférieur (bottom-right), 0 clic pour fermer, pour les confirmations d'actions mineures.

## 4. Champs et formulaires

- **5 états obligatoires** des champs : défaut, survol, **focus** (anneau ou bordure en couleur d'accent, `ring-2`), **erreur** (bordure rouge 1 px + message sous le champ), **désactivé** (fond gris neutre, opacité 50 %).
- **Validation en ligne à la perte de focus** + **mise en forme automatique** pendant la frappe (espaces tous les 4 chiffres d'une carte, téléphone, devise) : Stripe, Linear.
- **Mobile** : **1 à 2 champs** maximum, cases à cocher **≥ 32 × 32 px** (pas 12 px).
- **Cibles tactiles** : **40–48 px** (CTA 52–64 px), **12 à 16 px** entre cibles.
- Le détail des formulaires de produit (valeurs par défaut, masques, infobulles) : `saas-dashboards.md` §4.

## 5. Contenus de composants

- **Libellés cohérents** : un seul verbe par action sur tout le produit.
- **Icônes** : une seule bibliothèque SVG homogène (Phosphor, Lucide, Feather), taille alignée sur la hauteur de ligne ; **0 emoji** ; couleur seulement pour un statut.
- **États vides, skeletons, UI optimiste** : voir `saas-dashboards.md` §3.

## 6. Checklist composants

☐ Logo à gauche, ≤ 7 liens, état actif, chevrons sur les sous-menus ☐ « Accueil » textuel ☐ Pas de hamburger desktop ☐ Boutons 2:1, 4–5 états, CTA plein ☐ Champs : 5 états, validation on blur ☐ Popover / modale / tiroir bien choisis ☐ Toasts ☐ Cibles ≥ 40 px, écarts 12–16 px
