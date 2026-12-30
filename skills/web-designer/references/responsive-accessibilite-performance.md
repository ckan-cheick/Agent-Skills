# Responsive, mobile, accessibilité et performance

> Valeurs de référence, à adapter au projet.

## 1. Concevoir par contexte (*context first*)

- **Ne pas empiler passivement** les blocs desktop sur mobile (*irresponsible stacking*). Adapter les parcours, simplifier la copie, **supprimer les visuels secondaires et décoratifs**, boutons en pleine largeur.
- Plus de **50 %** (jusqu'à 90 %) du trafic vient des smartphones, avec une attention volatile (déplacement, transports). Agrandir le texte plutôt que le réduire.
- **Mobile first ou context first ?** La règle classique (concevoir d'abord le mobile) **contre** l'approche par contexte : si un SaaS B2B est utilisé à ~80 % sur ordinateur, ne pas brider le desktop au nom d'un dogme. **Arbitrage :** concevoir d'abord pour le **contexte d'usage réel**.

## 2. Grille et breakpoints

| Écran | Grille | Marges |
|---|---|---|
| **Desktop > 1024 px** | **12 colonnes** | — |
| **Tablette 768–1023 px** | **8 colonnes** | — |
| **Mobile < 767 px** | **4 colonnes** | **16 à 20 px** |

Burger : réservé aux largeurs étroites (< 992 ou < 768 px) ; sur desktop, **5 à 7 liens** visibles. Typographie : unités relatives et interpolation fluide de 320 à 1920 px (voir `typographie.md`) plutôt que de multiples ruptures.

## 3. Tactile

| Règle | Valeurs |
|---|---|
| **Cibles tactiles** | **40–48 px** de haut minimum ; **CTA principaux 52–64 px** (48–52 px sur desktop) ; cases à cocher **≥ 32 × 32 px** |
| **Espacement entre cibles** | **12 à 16 px** minimum |
| **Zone du pouce** | CTA et actions clés dans la **tranche inférieure** (ex. à 16–24 px du bas, ou barre fixe) |
| **Formulaires** | **1 à 2 champs maximum** (ex. e-mail pour lien magique) ; le reste dans le profil |
| **Carrousels** | Grilles de 3–5 colonnes → ruban horizontal à balayage ; **10 à 15 %** de la carte suivante visible ; calage CSS (`scroll-snap-type: x mandatory`, alignement au début) : géré par le GPU, sans JS lourd |
| **Micro-copie** | « Tap » / « Appuyez » à la place de « Click » / « Cliquez » ; jamais « Survolez » sur mobile |
| **Pas d'action au survol uniquement** | Aucune fonction ni info (suppression, copie, prix, sous-menu) accessible **seulement** au hover : 100 % visible ou accessible par un appui |
| **Header collant** | Réduire la hauteur, ou **masquer au scroll vers le bas** et réafficher au scroll vers le haut (**0,3 s**) ; un header de 80 px fixe grignote 20–30 % de la hauteur utile |

## 4. Accessibilité (WCAG)

- **Contraste** : **4,5:1** texte courant (< 18 pt / 24 px), **3:1** grand texte, **7:1** renforcé (AAA). Outils : Stark, Coolors, WebAIM. (Voir `couleurs-themes.md`.)
- **Focus clavier** : tout est atteignable à la touche Tab ; état de focus net (anneau de **2 à 3 px** en couleur d'accent, `:focus-visible`) ; **ne jamais** supprimer le contour sans le remplacer.
- **Pas de sens par la couleur seule** : doubler d'une icône (✓ ✕ !) ou d'un texte (≈ **8 % des hommes** sont daltoniens). Une bordure de champ rouge/verte sans message est insuffisante.
- **HTML sémantique** : **1 seul `<h1>`**, `<h2>` pour les sous-sections, `<nav>`, `<main>`, `<header>`, `<footer>`, de vrais `<button>` (pas de `<div>` cliquable) ; texte `alt` explicite sur **100 %** des images porteuses de sens.
- **Mouvement réduit** : respecter `prefers-reduced-motion: reduce` (WCAG 2.1, critère 2.3.3) : durées à 0 s ou suppression des mouvements X/Y, désactivation des parallaxes, rotations 3D et défilements animés. Troubles vestibulaires, cinétose.
- **Unités relatives (`rem`)** pour respecter le zoom du navigateur.

## 5. Performance (et performance perçue)

| Règle | Valeurs |
|---|---|
| **Images** | WebP (ou AVIF) ; **200 à 300 Ko** maximum par visuel ; *lazy loading* sous la flottaison. 1 s de délai de plus sur mobile ≈ **-7 %** de conversions |
| **Skeleton plutôt que spinner** | Blocs qui miment la disposition à venir, balayage en boucle de **1,5 s** ; temps perçu ramené à 0 ms (Linear, LinkedIn) |
| **Repli statique** | Sous **768 px** ou sur appareil lent : image WebP à la place des séquences 3D, vidéos au scroll, WebGL |
| **Polices système** quand la vitesse prime | 0 ms de chargement ; pile native (voir `typographie.md`) |
| **Chargement mobile** | Viser **moins de 1 à 2 s** ; tester sur de vrais smartphones (iOS et Android), pas seulement l'émulateur |
| **Animations lourdes** | Jamais au-dessus de la flottaison ; plus bas dans la page |

## 6. Checklist

☐ Conçu pour le contexte d'usage réel ☐ 12 / 8 / 4 colonnes ☐ Cibles 40–48 px (CTA 52–64) et 12–16 px d'écart ☐ CTA dans la zone du pouce ☐ Formulaire mobile ≤ 2 champs ☐ Carrousels avec peek et calage ☐ Aucune action cachée au survol ☐ Header collant allégé ☐ Contraste 4,5:1 ☐ Focus visible ☐ Information jamais par la couleur seule ☐ HTML sémantique, `alt` partout ☐ Mouvement réduit respecté ☐ Images WebP < 300 Ko ☐ Skeletons ☐ Repli statique mobile ☐ Testé sur vrais appareils
