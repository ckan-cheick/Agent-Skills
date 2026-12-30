# Mise en page, grilles, espacements, hero sections

> Valeurs de référence, à adapter au projet.

## 1. La section hero (80 à 90 % de l'effort)

**Constat :** 100 % des visiteurs voient le hero ; **60 à 80 %** ne scrollent jamais plus bas ; le visiteur décide en **50 ms** de rester ou de partir. Investir **80 à 90 %** du design et des tests A/B sur le hero (jusqu'à **+130 %** de conversion rien qu'en le testant).

**Les 4 fonctions du hero (règle des 5 secondes)**, sans avoir à défiler :
1. **Capter l'attention** (accroche forte : voir `landing-conversion-hooks.md`) ;
2. **Énoncer l'offre** : le résultat rêvé, pour qui ;
3. **Susciter le désir** : preuve, réduction de risque (micro-copie sous le bouton) ;
4. **Indiquer l'action suivante** : **un seul CTA principal**, clair.

| Règle | Détail |
|---|---|
| **Schéma en Z** | Logo en haut à gauche → navigation ou CTA secondaire en haut à droite → titre et proposition de valeur en bas à gauche → **CTA principal** ou visuel produit en bas à droite. Ne pas cacher le CTA dans la navigation ni le mettre au centre-gauche au-dessus du texte |
| **Slogans interdits** | Pas de « Innovative solutions for modern businesses ». Titre = bénéfice concret |
| **Un seul CTA** + micro-copie | Pas deux boutons concurrents (« Get Started » / « Start Free ») |
| **Visuel produit réel** | Capture de l'interface, graphique réel, visuel 16:9 sur mesure (voir `ia-slop-et-erreurs.md`) |
| **Effet d'amorce (*peek*)** | Faire dépasser **10 à 50 px** du haut de la section 2 au bas de l'écran pour inciter à scroller. Pas de flèche ni de texte « Scroll down » (superflus) |
| **Poids** | Jamais de séquence 3D ou canvas lourde **au-dessus de la flottaison** |

## 2. Grilles et espacements

| Règle | Valeurs |
|---|---|
| **Système 4pt / 8pt** | Tout (marges, paddings, espacements) en multiples de **4 ou 8 px** : 4, 8, 12, 16, 24, 32, 48, 64… Jamais 7, 11, 19, 23 px. Ex. : sous-titre / paragraphe **8 px**, étiquette / titre **12 px**, bloc de texte / bouton **32 px** |
| **Grille sous-jacente de 12 colonnes**, mais **1, 2 ou 3 colonnes de contenu** par section (4 pour e-commerce/catalogues) | **1 colonne** sur mobile ; pas 4, 5 ou 6 colonnes de texte dense |
| **Espace blanc généreux** (« Make it Appley ») | Padding vertical de section **80 à 120 px** sur desktop (py-20 à py-32) ; **32 à 48 px** entre blocs majeurs (Apple, Farley House, WorkOS) |
| **Proximité (Gestalt) : multiplicateur 1× / 2×** | Distance entre éléments liés = **1×** (ex. 16 px) ; avec l'élément précédent = **au moins 2×** (32 px). Une marge identique partout détache le titre de son paragraphe |
| **Composition variable** | Varier fortement image/texte/couleur d'une section à l'autre (100 % image + 60 % texte ; 80 % texte + 10 % image ; 100 % couleur unie) |
| **Pleine largeur (*full canvas*)** pour sites créatifs | Éléments jusqu'aux bords (100 % de la largeur) au lieu d'une colonne centrale de 1000 px sur un écran de 1920 px |
| **Grille à lignes visibles** (*straight line grid*) | Bordures **1 px** très discrètes (blanc à 10 % ou gris clair) aux intersections : look « logiciel » (Vercel, Better Stack, Linear) |
| **Mise à plat** | 0 carte surélevée sur les sections de présentation (WorkOS) |

**Contradictions :**
- **F-pattern** : lecture « en F » (classique) **ou** donnée obsolète. **Arbitrage :** ne pas s'y fier ; c'est la **hiérarchie visuelle** (taille, contraste, position) qui décide où l'œil se pose en 1er, 2e, 3e.
- **Grille 12 colonnes stricte** (propre et responsive) **ou** compositions asymétriques qui poussent aux bords (sites primés). **Arbitrage :** grille et 4/8 px pour produits et dashboards ; rupture assumée pour un site créatif, avec une grille cachée cohérente.
- **Boutons ghost** : voir `navigation-composants.md`.

## 3. Blocs de page

| Bloc | Règle |
|---|---|
| **Bento grid** | **1 carte vedette** (taille doublée, couleur d'accent ou inclinaison de **-2° à -3°**) entourée de **2 à 4 cartes de soutien** ; 2, 3 ou 4 colonnes. Pas de cartes toutes identiques (loi de Hick). Apple, Ramp, Supabase, Vercel, Butter |
| **Showcase à onglets** | **3 à 5 onglets**, transition en fondu ou léger glissement, tous les états maquettés (Miro, Webflow, MongoDB, ClickUp) |
| **Menus avec aperçus** | Miniatures de **120 à 200 px** dans les mégamenus (Intercom, Pipe, Klaviyo) |
| **Navigation principale** | **5 à 7 éléments** maximum au premier niveau (lois de Hick et Miller) ; secondaires en sous-menus ou pied de page |
| **CTA récurrent** | Répéter le CTA principal **tous les 2 à 3 écrans** de défilement, ou bouton collant (étude Chartbeat sur 25 millions de sessions : l'engagement et la décision se jouent souvent dans les 2e et 3e sections sous la flottaison) |
| **Pied de page** | **4 à 6 colonnes** thématiques (Produit, Ressources, Entreprise, Légal) avec en-têtes en gras ; ligne de copyright isolée en bas |
| **Modale** | Réservée aux actions complexes ou bloquantes (création, formulaire) ; fond assombri à **50–70 %** ; largeur **400 à 600 px** ; sinon un toast |
| **Texte sur image** | Placer le texte sur une zone calme ; dégradé du transparent à noir **60–80 %** derrière le texte |
| **Dashboard** | Vue principale en grille **2 × 2** ; **coin supérieur gauche** = donnée ou action n° 1 ; voir `saas-dashboards.md` |

## 4. Mobile (le contexte avant tout)

- **« Context first » :** ne pas empiler passivement les colonnes desktop. Masquer les visuels secondaires, boutons en pleine largeur, composants adaptés.
- **Cibles tactiles : 52 à 64 px** (contre 48–52 px sur desktop) ; **12 à 16 px** minimum entre deux boutons.
- **Grilles de 3, 4, 5 colonnes → ruban horizontal à balayage** avec **10 à 15 %** de la carte suivante visible (signal visuel de balayage).
- Détails dans `responsive-accessibilite-performance.md`.

## 5. Checklist layout

☐ Hero : 4 fonctions, 1 CTA, schéma en Z, visuel produit ☐ 4/8 px partout ☐ 1–3 colonnes de contenu ☐ Sections à 80–120 px de padding vertical ☐ 1× / 2× de proximité ☐ Composition variée d'une section à l'autre ☐ Pas de cartes inutiles ☐ Navigation ≤ 7 ☐ CTA répété ou collant ☐ Pied de page en colonnes ☐ Aperçu (peek) de la section suivante
