# Couleurs, palettes, thèmes clair et sombre

> Valeurs de référence, à adapter au projet.

## 1. Répartition et accent

| Règle | Valeurs | Pourquoi |
|---|---|---|
| **60-30-10** | **60 %** neutre/fond · **30 %** secondaire (structure, cartes, texte) · **10 %** accent (CTA, états actifs, éléments cliquables). Sur une largeur de 1000 px : 600 / 300 / 100 | Équilibre immédiat ; évite l'effet « vide-grenier » ; guide l'œil vers l'actionnable (Lemon Squeezy : 60 % violet, 30 % jaune, 10 % blanc) |
| **Accent unique réservé aux CTA** | **1 seule** couleur d'accent vive pour **100 %** des boutons de conversion principaux | Le cerveau associe cette teinte à « je peux agir » ; ne pas l'utiliser pour du texte passif, des badges non cliquables, des icônes décoratives |
| **Inversion pour interfaces vives** (*hyper colors*) | **60 %** de couleur vive saturée en fond, **30 %** nuance plus claire ou neutre pour les conteneurs, **10 %** couleur d'action tranchante | Sites jeunes et dynamiques (Dribbble : Gulen Razoo) |
| **Bordure d'accent** | Pour faire ressortir une carte clé sans briser le 60-30-10 : bordure de **1 à 2 px** (ou dégradé de bordure) en couleur d'accent | Raffiné ; au lieu de remplir toute la carte (Linear, Starlight) |
| **Couleurs analogues et complémentaires** | Analogues : décalage de teinte de **±15° à ±30°** ; complémentaires : **180°** | Enrichir sans détruire l'harmonie (Mailchimp : jaune + turquoise ; Airbnb : rose vif + rose foncé) |

**Contradiction (arbitrage) :** le 60-30-10 est « indispensable » **ou** un simple point de départ ; un design à 2 couleurs est tout aussi valable (« If it looks good, it is good »). **Arbitrage :** appliquer par défaut ; s'en écarter seulement avec une intention claire et vérifiée à l'écran.

## 2. Format et tokens

- **Utiliser HSL ou OKLCH**, pas HEX/RGB, pour composer palettes et nuances. HSL : teinte 0–360, saturation 0–100 %, luminosité 0–100 %. OKLCH : luminosité 0–1, chroma **0 à 0,4** (plage UI **0 à 0,15–0,2**), teinte 0–360 ; format par défaut de **Tailwind CSS v4**.
- **Rampes de 10 nuances** par couleur (primaire, neutre, sémantiques) : **50, 100, 200 … 900**. 50–100 : fonds de cartes et survols clairs ; 300–500 : accent, boutons, éléments actifs ; 700–900 : textes et fonds sombres. Pas de hex en dur dans les composants : passer par des variables sémantiques (Realtime Colors, UI Colors).
- **Extraire la palette d'une vraie photo** (Coolors, Anchor) : **3 à 4 hex dominants** (fond, structure, accent), ou injecter la capture dans le prompt de l'IA.
- **Retour aux teintes fondamentales** (tendance 2026) : orange chaud (*burnt orange*), tons terreux ou pastel, vert forêt, bleu primaire atténué, plutôt que néon fluo (#00FF00) ou bleu électrique.
- **Harmonie des images** : les teintes dominantes des photos et visuels restent dans les **2 à 3 couleurs** de la charte (pas de hoodie rose fluo sur un site noir et blanc).

## 3. Neutres teintés, jamais de noir ni de blanc purs

- Pas de `#000000` ni `#FFFFFF` en fond ou en texte : injecter **2 à 5 % de saturation** (HSL) ou un **chroma de 0,01 à 0,03** (OKLCH) de la couleur de marque dans les gris.
- Texte secondaire : **40 à 70 %** d'opacité (ou gris moyen).
- Pourquoi : le contraste brut éblouit et fatigue ; le gris teinté donne un rendu haut de gamme (Headspace, Linear, Stripe, WorkOS).

## 4. Contraste (WCAG)

| Cas | Ratio minimal |
|---|---|
| Texte courant (< 18 pt / 24 px) | **4,5:1** (AA) |
| Grand texte (> 24 px, ou 18 px gras) | **3:1** (AA) |
| Accessibilité renforcée | **7:1** (AAA) |
| Noir sur blanc | 21:1 |

Un ratio de 3,7:1 (gris clair sur blanc) échoue. Outils : Coolors, Stark (Figma/Chrome), WebAIM. L'information ne repose jamais sur la couleur seule.

## 5. Couleurs sémantiques et états

- **Ne jamais remplacer les couleurs d'état par la couleur de marque** : **vert** = succès, **rouge** = erreur/destructif, **jaune/orange** = avertissement/attente, **bleu** = information. Un bouton « Delete Account » reste **rouge**, même sur une app violette.
- **États des composants** : *hover* = légèrement plus clair ou plus saturé (jamais transparent ni effacé) ; *active/pressed* = légèrement plus sombre ; *disabled* = gris neutre à **40–50 %** d'opacité ; curseur `pointer` au survol.

## 6. Dégradés, bruit, lisibilité sur image

| Cas | Règle |
|---|---|
| **Dégradé violet/bleu néon** (« tech bro gradient ») | **0** par défaut ; fonds unis neutres ou dégradés à faible écart de luminosité entre deux nuances proches |
| **Dégradé radial « spotlight »** | Plus clair au centre, plus sombre sur les bords, pour diriger l'œil vers le titre et le produit (hero) |
| **Bruit (*noise overlay*)** | Calque SVG/image à **2 à 5 %** d'opacité sur fonds sombres et dégradés : supprime le *banding* et donne un aspect cinématographique |
| **Texte clair sur image ou vidéo** | Dégradé du transparent à noir **à 60–80 %** d'opacité derrière le texte (ou flou progressif) |

**Contradiction :** « tuer tous les dégradés » **ou** dégradés radiaux et bordures en dégradé sur mesure. **Arbitrage :** aplats par défaut ; un dégradé discret est admis s'il vient de la charte.

## 7. Mode sombre (la luminosité définit l'élévation)

Ne **jamais inverser** mathématiquement le mode clair.

| Niveau | Luminosité (HSL) |
|---|---|
| Fond de page | **0 à 5 %** |
| Cartes et surfaces (niveau 1) | **5 à 10 %** |
| Conteneurs surélevés, modales (niveau 2) | **10 à 15 %** |

- **Pas d'ombre noire** (invisible) : remplacer par une **bordure fine de 1 px à 10–20 % d'opacité** (blanc à 10 %) ou un trait de lumière supérieur légèrement plus clair.
- **Puces, badges et cartes** colorés : saturation et luminosité **réduites**, texte/icône interne plus lumineux, pour éviter une lueur agressive.
- Pas de texte blanc pur sur fond noir pur. Teinter les fonds sombres de la marque.
- **Thème par défaut (contradiction) :** dark mode systématique (impact immersif) **ou** mode clair neutre (off-white) pour B2B, accessibilité et dashboards complexes. **Arbitrage :** suivre la préférence système (clair et sombre), mode clair neutre par défaut pour les outils de travail ; dark par défaut pour un site créatif ou média si le brief l'assume.

## 8. Checklist couleurs

☐ 60-30-10 respecté et accent unique réservé aux CTA ☐ Neutres teintés (2–5 %), ni #000 ni #FFF ☐ Rampes en HSL/OKLCH, tokens sémantiques ☐ Contraste 4,5:1 / 3:1 vérifié ☐ Rouge/vert/jaune/bleu pour les états ☐ États hover/active/disabled ☐ Dark : 0–5 % / 5–10 % / 10–15 %, bordures claires, pas d'ombres noires ☐ Aucun dégradé néon par défaut
