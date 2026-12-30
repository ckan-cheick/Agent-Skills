# Direction artistique et processus créatif

Une direction artistique réussie repose sur **une intention claire** et des **métaphores visuelles propres au domaine du client**, définies **avant** de dessiner ou de générer quoi que ce soit. L'IA, elle, ne possède aucun goût : sans direction, elle retombe sur la moyenne de ses données (voir `ia-slop-et-erreurs.md`).

## 1. La recherche d'univers graphique

| Règle | Valeurs | Pourquoi |
|---|---|---|
| **Tableau Pinterest dédié** au projet : mots-clés évidents du secteur, puis représentations abstraites (icônes, objets réels du domaine, logos, typographies, textures) | **100 pins minimum** (150, 200, 300 si possible) avant de concevoir | Fait émerger des motifs récurrents (formes, matières, teintes) et des métaphores propres au client. Exemples : PK Metal (vis, métaux, bois), studio de cinéma (vieux appareils Kodak) |
| **Pyramide des références** : remonter de Dribbble/Behance vers les interfaces web, puis le design graphique et les magazines, l'architecture et le design industriel, les inventions, et enfin la **nature** | 6 niveaux | Ne consulter que d'autres web designers enferme dans une boucle de tendances éphémères (*trend hunter*) |
| **Inspiration éditoriale et imprimée** : magazines, livres d'art, premières pages et doubles pages | Observer les contrastes d'échelle | Les sites primés rompent avec les gabarits web et s'inspirent du graphisme imprimé |
| **Swipe file quotidien** : sauvegarder captures, lien source et polices utilisées | **10 à 15 min par jour** ; polices classées par style (serif, sans-serif, script, display, monospace) | L'œil se forme par l'observation régulière, pas au démarrage d'un contrat |
| **Soustraction créative** : se limiter à 1 ou 2 sources de veille de confiance | 1 à 2 sites (ex. Awwwards + Referral.design) | Trop de sources = confusion et paralysie |
| **Bibliothèques spécialisées** selon le besoin | Voir `inspiration-web.md` | Des produits réels en production valent mieux que des concepts irréalistes |

## 2. Les principes de direction

1. **Peu d'ingrédients** (*few ingredients*) : **1 à 2 familles** de polices éprouvées, **2 à 4 niveaux** de hiérarchie typographique, palette restreinte en **60-30-10**. Les sites primés reposent sur la sobriété (Oscilloscope : jaune, noir, blanc, gris foncé ; Helvetica).
2. **Les 4 piliers d'abord** : **mise en page, couleur, typographie, images**. À maîtriser **avant** toute animation ou effet 3D. Ajouter des effets sur une base bancale rend le design « tacky » (règle d'or : « Design matters, but words close deals »).
3. **Polices éprouvées par le temps** plutôt que la police à la mode de la semaine : Helvetica (1957), Futura (1927), Garamond (1495), Akzidenz Grotesk ; sélection de **18 polices** incontournables (ou **6** selon Vignelli). Ce n'est pas la nouveauté de la police qui fait le design, c'est la façon de l'agencer.
4. **Rôles typographiques** : police d'affichage (*display*) pour de **très courts titres** (3 mots) ; police neutre à haute lisibilité dès que le texte dépasse **7 à 10 mots**.
5. **Concordance sémantique** (*brand character*) : chaque décision (prise de vue, illustration, palette) découle du caractère de la marque, pas des tendances. **1 seul style visuel** par projet (studio épuré pour du produit, illustrations pour du ludique, documentaire pour l'aventure). Pas de néon sur une marque rétro.
6. **Modulation des pourcentages de composition** : faire varier fortement les proportions image/texte/couleur d'une section à l'autre (100 % image avec 60 % de texte superposé, puis 80 % de texte et 10 % d'image, puis un bloc 100 % couleur unie). Éviter l'alternance prévisible « image à gauche / texte à droite ».
7. **Wireframe séparé de l'identité** : fixer la structure et le flux d'information **avant** l'habillage graphique (couleurs, textures, polices). Méthode du **« Frankensteining »** : assembler les meilleurs blocs de différents sites (hero d'un site A, ruban de logos d'un site B, cartes de fonctionnalités d'un site C, témoignages d'un site D) pour bâtir le squelette. On réutilise des **structures**, jamais des images ni du texte.

## 3. Ce que le visiteur perçoit (biais utiles)

| Concept | Valeur | Usage |
|---|---|---|
| **Effet de halo** | Opinion formée en **50 ms** ; **5 secondes** avant le retour arrière | Soigner de façon obsessionnelle le haut de page (hero). Premier écran élégant ⇒ on présume que tout le produit l'est (Apple, Stripe, Mercury contre Bank of America surchargé) |
| **Fluidité cognitive** | **1 seul message** par section | Hiérarchie stricte, espace blanc généreux, parcours prévisible ; supprimer tout élément sans fonction de guidage |
| **Loi de Peak-End** (Kahneman) | **1 moment d'intensité maximale** dans le parcours | Concentrer l'effort d'animation et de micro-copie sur une action clé réussie et sur une fin de parcours soignée (Duolingo, Revolut, Airbnb, Apple Design Awards) |

## 4. Présenter aux clients

- Les clients non-designers projettent mal un moodboard abstrait. **Préférer 3 à 4 concepts concrets** maquettés (ex. industriel/brutaliste, intemporel/minimaliste, impactant), ou **un concept unique très affirmé** si le besoin est parfaitement compris.
- Si l'on utilise un moodboard : **3 à 5 images** maximum, qui représentent une ambiance, pas une liste de choses à copier.

## 5. Cadrer l'IA

- Jamais de prompt de design sans **image de référence** (capture, URL) **et** fichier de règles (`design.md`/`agents.md`) : palette hex, polices, espacements, style d'animation (voir `workflow-ia-et-processus.md`).
- Bibliothèques de tokens existantes (ex. Aura : 600+ fichiers `design.md`).

## 6. Arbitrages

- **Dribbble/Behance : à utiliser ou à rejeter ?** Utiles pour des idées de dashboards et de composants (avec Mobbin), **mais** accusés d'encourager la copie en boucle de designs irréalistes « de designers pour des designers ». **Arbitrage :** s'en servir pour le **mouvement et l'ambiance**, jamais comme seule source ; équilibrer avec des produits réels (Mobbin, Referral.design, Awwwards) et des références hors web.
- **Figma/papier d'abord ou design directement dans le code ?** Maquette haute fidélité avant code **contre** design dans le code pour tester tout de suite les interactions. **Arbitrage :** wireframe d'abord (papier ou outil), puis choix selon le projet ; un site très animé gagne à être prototypé dans le code.
- **Moodboard ou maquettes concrètes ?** Voir §4 : maquettes concrètes pour les clients non-designers.
