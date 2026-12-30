# Typographie et hiérarchie textuelle

> Valeurs de référence, à adapter au projet.

## 1. Choisir les polices

| Règle | Valeurs | Pourquoi / exemples |
|---|---|---|
| **1 à 2 familles** par projet. Une police décorative s'associe à **une seule** police neutre | 3 polices = limite extrême ; 4 = erreur ; **0** police éphémère à la mode | Pollution visuelle et charge cognitive. Vignelli : 6 polices de base, 10 au total. Oscilloscope : Helvetica seule |
| **Polices éprouvées** (décennies ou siècles) | Helvetica, Futura, Garamond, Akzidenz Grotesk ; 18 polices incontournables | Ce n'est pas la nouveauté qui fait la qualité |
| **Abandonner Inter brute** (signature AI slop) | Nommer des polices : « Use Satoshi for headings and DM Sans for body text » ; ou Inter retravaillée (Inter Display, lettrage -2 %) | Inter d'usine = v0, Lovable, `init shadcn` |
| **Corps : grande hauteur d'x**, contrepoinçons ouverts, caractères distincts (I, l, 1, O, 0) | **x-height 68 à 75 %** : Inter 69 %, Space Grotesk 70 %, DM Sans 72 %, Work Sans 75 %, Open Sans 78 %, Switzer 79 %. À éviter pour le corps : Satoshi 66 %, polices < 60 % | Lisibilité à 14–16 px |
| **8 polices UI de référence** (95 % des projets) | Inter, Space Grotesk, Work Sans, DM Sans, Satoshi, Supreme, Switzer, Open Sans | Google Fonts et Font Share |
| **Polices d'affichage (*display*)** : une seule par page, titres courts | **7 à 10 mots maximum** ; ex. PP Editorial New, PP Pangram, Fakultet | Jamais pour paragraphes, boutons ou libellés |
| **Association** : personnalités contrastées, anatomie complémentaire | Même famille : écart d'au moins **2 crans de graisse** ou changement de largeur (ex. Archivo Regular + Condensed ExtraBold) ; deux familles : 1 sans-serif + 1 serif (Helvetica + Garamond, Plantin + Neue Haas) ou display + sans neutre | Deux polices trop proches (Poppins + Century Gothic) = conflit |
| **Monospace** | Code, chiffres précis, horodatages, style « fiche technique » (IBM Plex Mono, PP Supply Mono, Space Mono, Courier Prime) | Jamais pour le corps d'une page grand public |
| **Pile de polices système** (perf, 0 ms de chargement) | iOS/macOS : San Francisco ; Android : Roboto ; pile CSS « system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto » | Évite Arial/Helvetica non optimisées en repli |
| **Polices libres de droits** | Font Share (Satoshi, Switzer, Supreme), The League of Movable Type (Neue Black, Raleway), Font Fabric (Gwen, Code Next, Intro) | Sortir du catalogue Google Fonts habituel |

## 2. Tailles, échelle et contraste

- **Contraste d'échelle** : très grands titres d'accroche (**48, 64, 110 px ou 6 rem**) avec un corps nettement plus petit (**16 à 18 px**). Titres courts : **1 à 5 mots**. Un titre à 20 px pour un corps à 16 px est trop timide.
- **Nombre de tailles** : landing page = **6 tailles maximum** ; dashboard = plage réduite, **aucune taille > 24 px**, jamais de texte ≤ 10 px.
- **Tailles minimales** : corps **16 px** (1 rem = 16 px) ; étiquettes/légendes **12–13 px minimum**.
- **Échelle géométrique** (ratio du nombre d'or) : × **1,618** pour de grands contrastes (16 → 26 → 42 → 68 → 110 px) ; × **1,27** (racine carrée) pour interfaces denses et mobile (16 → 20 → 26 → 33) ; × **1,17** (racine cubique) pour dashboards très denses. Contre-point : « If it looks good, it is good » : ces formules sont des points de départ ; l'œil décide.
- **Typographie fluide** : unités relatives (`rem`, `em`) pour respecter le zoom et les préférences d'accessibilité ; interpolation continue de la taille entre un écran de **320 px** et un écran de **1920 px** (fonction CSS `clamp()`) plutôt que de multiples ruptures de breakpoints.
- **Hiérarchie dans un composant** : **2 tailles maximum** ; la distinction vient de la **graisse** (saut d'au moins 2 crans : Regular 400 → Semibold 600 ou Bold 700, pas Regular → Medium) et de la **couleur/opacité** (100 % pour le prioritaire, **40 à 70 %** pour le secondaire). Exemples : Basecamp, Astra.

## 3. Interlignage et lettrage (inversement proportionnels à la taille)

| Élément | Interlignage | Lettrage |
|---|---|---|
| **Grands titres** (> 36–48 px) | **1,1× à 1,3×** (Google 1,2×, Dropbox 1,2×, Uber 1,2× à 1,5×) | **-1 % à -3 %** (-0,02 à -0,03 em) |
| **Corps de texte** | **1,3× à 1,5×** | **0 % à +1 / +2 %** |
| **Majuscules** (*all caps*) | — | **+0,05 em à +0,1 em** ; **1 à 3 mots** maximum |
| **Boutons** | — | léger élargissement, graisse **Semibold 600 ou Bold 700**, taille **14–16 px** |

Bannir la valeur par défaut des logiciels (**125 %**) : compromis qui ne convient ni aux titres ni aux paragraphes. Pas de lettrage négatif sur le corps de texte.

## 4. Alignement et largeur de ligne

- **Tout bloc de plus de 3 lignes est aligné à gauche** (100 %). Le **centrage** est réservé aux titres et blocs de **1 à 3 lignes**. Le **texte justifié est banni** sur le web (rivières blanches).
- Ne jamais mélanger un titre centré et un corps à gauche dans le même composant (« remix »).
- **50 à 75 caractères par ligne** (Baymard Institute) ; **≈ 600 px** de large maximum pour un paragraphe en 18 px (conteneur `max-w-md`). Des lignes trop longues intimident, font sauter le texte et baissent les conversions.

## 5. Système sémantique

- **1 seul H1 par page**, H2/H3 pour découper ; un système H1–H6, paragraphe, bouton, étiquette. Google et les lecteurs d'écran lisent d'abord cette structure.
- Contraste de chaque niveau : **4,5:1** minimum (petit texte), **3:1** grand texte, **7:1** pour le niveau renforcé (AAA). Outils : Stark, Coolors, WebAIM.
- **Libellés de boutons explicites** (« See Pricing », « Book Demo ») ; pas de « Submit », « Click Here », « Let's do this » ; jamais de graisse fine (Light 300).
- **Tronquer** les libellés longs dans tableaux et cartes (points de suspension, ou limitation à 2 lignes) pour protéger la structure.

## 6. Animation typographique

Pour animer un texte au scroll (niveau Awwwards) : le **découper en mots ou caractères** par script (GSAP SplitText ou SplitType) dans un conteneur qui masque le débordement ; décalage entre éléments **0,006 s à 0,06 s** par lettre ou mot ; jamais des dizaines de balises écrites en dur. Détails : `animations-scroll.md`.

## 7. Arbitrage

- **Formules rigides ou œil ?** Le nombre d'or donne une base harmonieuse ; il ne remplace pas le jugement. Vérifier le résultat à l'écran.
- **Inter** : à éviter brute ; acceptable **retravaillée** (lettrage, majuscules, Inter Display) ou remplacée.
- **Satoshi** a une x-height de 66 % : excellente pour les titres, moins pour le corps (désalignement vertical avec les majuscules).
