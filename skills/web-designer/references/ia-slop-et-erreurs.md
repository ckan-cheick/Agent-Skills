# Éviter la médiocrité visuelle de l'IA (« AI slop ») et les 30 erreurs fréquentes

« AI slop » : le rendu générique, prévisible et reconnaissable des interfaces générées par IA sans contrôle humain (v0, Lovable, Cursor, `init shadcn`…). Le constat est largement partagé : **l'IA n'a pas de goût**. Elle réutilise ses réglages d'usine à chaque composant. Le designer agit comme un **éditeur** : il cadre (références, contraintes chiffrées), génère plusieurs pistes, puis supprime et corrige sans pitié. Ce fichier sert à la fois à **concevoir** (ne pas tomber dans le piège) et à **auditer** (repérer les signatures).

## 1. Les 15 signatures de l'AI slop et leur remède

| # | Signature | Remède chiffré | Pourquoi |
|---|---|---|---|
| 1 | **Cartes surélevées partout** (*card overload*) : chaque bloc dans une carte avec ombre et bordure | 0 carte inutile sur une landing page. Poser à plat sur le fond ; séparer par padding, espacement, taille et graisse | Empilement de boîtes = signature n° 1 du vibe coding (exemple : WorkOS pose tout à plat) |
| 2 | **Bordures partout** (sous les titres, entre cartes, dans la sidebar) | **1 à 2 bordures discrètes** au total sur une interface (ex. une pour la sidebar, une sous l'en-tête) | Bruit visuel (Stripe, Linear, Notion en utilisent très peu) |
| 3 | **Sous-titres explicatifs redondants** (« Manage your API keys » sous « API Keys ») | **0 sous-titre** quand le titre est explicite | L'utilisateur sait où il est |
| 4 | **Emojis** dans titres, boutons, badges | **0 emoji** dans l'UI ; icônes SVG homogènes (Phosphor, Lucide, Feather) | Signal n° 1 d'un produit fait sans effort visuel |
| 5 | **Dégradés violets/bleus néon**, couleurs vives différentes sur chaque carte | Couleurs unies, fonds neutres teintés ; règle **60-30-10** ; **1 seule** couleur d'accent vive | Les LLM retombent toujours sur les mêmes dégradés |
| 6 | **Lueurs, orbes, météores, effets de survol bizarres** (bouton qui fuit la souris) | **0** effet de lumière parasite en fond ; survols natifs et simples | Simples à coder, aucune valeur utilisateur |
| 7 | **Police Inter brute** | Choisir délibérément (Satoshi, DM Sans, Urbanist, Space Grotesk…) ou régler Inter : titres à **-2 % à -3 %** de lettrage et **110–120 %** d'interlignage | Inter d'usine = signature v0/Lovable/shadcn |
| 8 | **Trop de tailles de texte** ; petit label parasite au-dessus du H1 | **6 tailles maximum** sur une landing page, **1 à 2 familles** ; dashboard : taille max **24 px** | Un 4e/5e niveau brouille la hiérarchie |
| 9 | **Boutons « ghost »** pour le CTA principal | CTA principal : **fond plein à 100 %** et fort contraste ; ghost seulement pour secondaire/annuler | Perçus comme inactifs : moins de clics |
| 10 | **Onglets encastrés** (shadcn *Inset Tabs*) en navigation principale | 0 onglet encastré en en-tête ; onglets **soulignés** ou sidebar de liens simples | Composant mal placé |
| 11 | **Survol qui efface** (texte qui devient transparent au hover) | Le survol **augmente** contraste/lisibilité (opacité 0,7 → 1,0, fond plus clair) ; curseur `pointer` | Casse la boucle de retour visuel |
| 12 | **Plusieurs CTA identiques dans le hero** (« Get Started » + « Start Free ») sans réassurance | **1 CTA principal** + micro-copie de réassurance (« Gratuit pour toujours », « Sans carte bancaire », « Annulable à tout moment ») | Confusion et hésitation (ClickUp) |
| 13 | **Icônes surdimensionnées ou multicolores** | Taille de l'icône = **hauteur de ligne** du texte (icône 24 px pour line-height 24 px) ; couleur seulement pour un **statut** (vert valide, rouge erreur, gris inactif) | Cohérence des lignes de texte |
| 14 | **Illustrations abstraites, cartes vides** | De vraies **captures d'écran du produit**, graphiques réels, visuels générés sur mesure ; visuels hero **16:9 HD** | Une landing sans vrai produit « respire le faux » |
| 15 | **Scrolljacking** | Ne jamais intercepter la molette ; animations liées au scroll par *scrub*, défilement doux (Lenis), **fallback statique sur mobile** | Sensation de mélasse, perf mobile |

## 2. Dashboards et interfaces SaaS (signatures supplémentaires)

- **Actions au premier niveau partout** (œil, copie, suppression, stats dans chaque ligne) → masquer derrière un menu `...`, un badge cliquable ou un popover. **3 à 4 colonnes maximum** par tableau principal.
- **Chiffres alignés à gauche** → alignés **à droite** (unités, dizaines, centaines se superposent). Statuts répétés (« Active », « Pending ») → **badges/puces** compacts.
- **Cartes KPI avec grands graphiques** → **sparklines** de **20 à 40 px** de haut + variation (« +12 % ») à côté du chiffre.
- **Modale de confirmation pour tout** → **toast de 2 à 3 s** en coin pour les actions sans risque (lien copié, sauvegardé). Linear, Dub, Vercel.
- **Tableaux vides** (« No items found ») → **état vide** : illustration/icône sobre + 1 message sur l'intérêt de la fonction + **1 bouton d'action**.
- **Pop-up d'onboarding à 6 puces** → **divulgation progressive** : 1 infobulle visible à la fois, ou une petite checklist discrète.
- **5 colonnes de tarifs** → **3 formules maximum**, prix mensuel mis en avant (grande taille), nom de l'offre plus petit, ce que le plan supérieur apporte en plus (Resend, Supabase). Loi de Hick.
- **Bouton trop carré ou trop haut** → rembourrage horizontal = **2×** le vertical (12 px / 24 px, ou 16 px / 32 px).

## 3. Discipline de prompt (quand on fait générer par IA)

1. **Concevoir avant de coder** : wireframe (papier, Figma, capture), cahier des charges (PRD ou brief) et référence visuelle **avant** le premier prompt. Un prompt brut « construis-moi une app de X » verrouille l'agent dans une structure médiocre.
2. **Fichier de règles permanent** (`design.md` ou `agents.md` à la racine) lu à chaque prompt : palette (hex), rayon des coins (ex. **10 px** pour les petits composants), paddings autorisés, polices, tokens. Sans lui, l'IA dérive vers ses défauts.
3. **Fournir des références visuelles** : capture 16:9 d'une section réelle (Mobbin, Dribbble), palette (Coolors) injectée avec ses hex, wireframe annoté.
4. **Prompts ultra-précis, chiffrés, positifs** : « réduis le padding latéral du hero de 32 px », « titre à 48 px semibold », « texte en #101827 », « letter-spacing -2 % ». Jamais « plus joli », « make it pop ». Préférer les consignes affirmatives.
5. **Atomique + points de contrôle** : 1 section ou 1 fonction par prompt ; un *checkpoint* (Git, Replit) après chaque composant validé ; si l'IA échoue **une fois**, revenir au dernier checkpoint plutôt que répéter « fix it ».
6. **Explorer en parallèle** : 5 à 20 pistes avec plusieurs modèles/outils (v0, Magic Patterns, Cursor, Gemini, Claude), puis **fusionner à la main** les meilleures idées. Ne jamais publier le premier résultat brut (*accept all changes*).
7. **Démarrer d'un starter** pré-configuré (shadcn/Tailwind) peut empêcher l'IA de réinventer du code, **à condition de personnaliser les tokens** (polices, couleurs, rayons) pour masquer l'origine.

## 4. Les 30 erreurs fréquentes : repérer → corriger

| # | Erreur | Comment la repérer | Correction |
|---|---|---|---|
| 1 | Surutilisation des cartes | Empilement de boîtes ombrées | Mise à plat, padding et typographie |
| 2 | Inter brute | Look « shadcn d'usine » | Combinaison explicite, ou Inter réglée (-2 %) |
| 3 | Dégradés / orbes violet-bleu néon | Lueur violette dans le hero | Aplats, fond neutre teinté, hex d'une vraie photo de marque |
| 4 | Ghost button en CTA principal | Le CTA ressemble à un cadre inactif | Fond plein 100 % couleur d'accent |
| 5 | Toutes les actions au premier niveau | Icônes œil/copie/supprimer sur chaque ligne | Menu `...`, badge cliquable, popover |
| 6 | Bordures partout | Traits sous chaque titre et conteneur | Supprimer ; l'espace structure |
| 7 | Sous-titre redondant | « API Keys » + « Manage your API keys » | Supprimer |
| 8 | Onglets encastrés en nav principale | La nav ressemble à « Aperçu / Code » | Onglets soulignés ou sidebar |
| 9 | Dark mode par inversion | Cartes plus sombres que le fond, ombres noires invisibles | Fond le plus sombre (**0–5 %** de luminosité), cartes plus claires (**5–10 %**), bordure fine claire **1 px** |
| 10 | Long texte centré | Début de ligne en zigzag | Alignement à gauche pour tout bloc de plus de 3 lignes ; centrage réservé aux titres de 1 à 3 lignes |
| 11 | Titre centré + corps à gauche | Alignements mélangés dans un composant | Harmoniser (tout à gauche) |
| 12 | Interlignage non réglé sur grands titres | Grand vide entre les lignes d'un H1 ≥ 48 px | **1,1–1,2×** pour les titres ; **1,3–1,5×** pour le corps |
| 13 | Lettrage non resserré | Titre géant « lâché » | **-1 % à -3 %** (-0,02 à -0,03 em) sur H1/H2 |
| 14 | Lignes trop longues (> 75 caractères) | Paragraphe de 800–1200 px | **50–75 caractères** par ligne (≈ 600 px max) |
| 15 | Multiplication des couleurs d'accent | 5–8 couleurs vives de poids égal | 60 % neutre / 30 % secondaire / 10 % accent d'action |
| 16 | Contraste WCAG insuffisant | Texte gris clair sur blanc | **4,5:1** texte courant, **3:1** grands titres |
| 17 | Cibles tactiles trop petites | Appuis à côté du bouton | **40–48 px** de haut (CTA principal mobile **52–64 px**) |
| 18 | Pas de validation en ligne | Bannière rouge globale après envoi | Validation à la perte de focus (*on blur*), bordure rouge + message sous le champ |
| 19 | Formulaire mobile trop long | Chute de conversion sur mobile | **1 à 2 champs** (ex. e-mail + lien magique) ; le reste dans le profil |
| 20 | Scrolljacking | Défilement lourd, « mélasse » | Scroll natif, *scrub*, Lenis |
| 21 | Animations trop lentes | On attend la fin pour lire | Micro-interactions **0,15–0,3 s**, apparition de texte **0,5–1,0 s**, décalage par lettre ≈ **0,006 s** |
| 22 | Animations non adaptées au mobile | Contenu qui déborde (translation fixe de 500 px) | Règles par largeur d'écran, rendu statique épuré sur mobile |
| 23 | Focus clavier supprimé | Impossible de voir où on est avec Tab | Garder le contour natif ou un anneau net de **2–3 px** en couleur d'accent |
| 24 | Hamburger sur desktop | En-tête vide sauf l'icône | **5 à 7 liens** visibles ; hamburger réservé au mobile |
| 25 | Pas d'états de bouton | Rien ne change au survol/clic | **4–5 états** : défaut, survol, pressé, désactivé (gris, 50 % d'opacité), chargement |
| 26 | Titres vagues centrés produit | « Nos fonctionnalités », « What we do » | Titres centrés sur le bénéfice (« Obtenez [résultat] sans [douleur] ») |
| 27 | Pas de micro-copie sous le CTA | Le visiteur hésite à cliquer | « Gratuit pour toujours • Sans carte bancaire » |
| 28 | Pied de page en vrac | 25 liens en nuage de mots | **4 à 6 colonnes** thématiques avec en-têtes en gras |
| 29 | Header collant trop haut sur mobile | 20–30 % de la hauteur mangée | Réduire, ou masquer au scroll vers le bas et réafficher au scroll vers le haut |
| 30 | Pas d'état vide | « No data available » | Illustration sobre, titre pédagogique, bouton d'action |

## 5. Avis contradictoires (arbitrage)

- **Composants shadcn bruts** : accusés de produire le slop (onglets, cartes, Inter) **mais** recommandés comme point de départ pour éviter du code brouillon. **Arbitrage :** partir d'un starter, **toujours** personnaliser polices, couleurs, rayons et supprimer les composants par défaut mal placés.
- **Dégradés** : « tuer tous les dégradés » (aplats) contre « les adapter à la marque » (pastels, tons terreux, bordures en dégradé subtil). **Arbitrage :** aplats par défaut ; un dégradé n'est admis que s'il vient de la charte et qu'il est discret.
- **One-shot ou itératif** : un brief JSON très détaillé peut donner un bon premier jet **mais** presque toujours du slop ou des bugs. **Arbitrage :** itérer section par section, avec points de contrôle.
