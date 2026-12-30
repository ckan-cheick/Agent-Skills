# Animations, GSAP, ScrollTrigger et interactions au scroll

Ce fichier couvre l'animation web (surtout GSAP) : scroll storytelling, micro-interactions, effets des sites primés. Il donne **les valeurs et les règles**, sans code. L'animation **sert** la hiérarchie et la compréhension ; elle ne remplace jamais une bonne mise en page (les 4 piliers d'abord : voir `direction-artistique.md`).

## 1. Principes

1. **Pas de scrolljacking.** Ne jamais bloquer, intercepter ou forcer la molette. Lier l'avancement de l'animation au scroll (option *scrub* : `true`, ou **0,5 à 1,5 s** de rattrapage) sans toucher au défilement natif. Le blocage donne une sensation de « mélasse », dégrade le mobile et augmente le rebond.
2. **Défilement doux (Lenis ou Locomotive Scroll)** pour que les animations liées au scroll ne saccadent pas au cran de la molette : synchroniser son horloge avec celle de GSAP et désactiver le lissage de retard de GSAP.
3. **La taxe de vitesse** (*speed tax*) : l'animation accompagne l'action, jamais ne la fait attendre.

| Type | Durée |
|---|---|
| **Micro-interactions et survol** | **0,15 à 0,3 s** (150–300 ms) ; survol/clic : **0,2 à 0,3 s** |
| **Apparitions de contenu** (reveals) | **0,5 à 1,0 s**, avec décalages très courts |
| **Texte principal** | Aucun délai > **1 s** (jamais 2 ou 3 s) |
| **Décalage (*stagger*) par caractère** | **0,006 à 0,06 s** (0,006 à 0,02 s typique) |
| **Décalage par mot** | **0,01 à 0,08 s** (0,02 typique) |
| **Décalage par carte ou module** | **0,1 à 0,3 s** |
| **Préchargeur** | **1,0 à 3,0 s maximum** |
| **Menus, modales réversibles** | **0,3 à 0,6 s** |

4. **Courbes (*easings*)** : jamais linéaire pour des déplacements (sauf boucles continues). Apparitions : sorties douces *power2.out*, *power3.out*, *power4.out*, *expo.out* (départ vif, freinage doux). Va-et-vient / scroll : *power1.inOut*, *circ.out*. Ressort / pop : *back.out* ou *back.inOut* (dépassement contrôlé). Boutons et modales : *circ.inOut* ou la courbe cubic-bezier(0,16 ; 1 ; 0,3 ; 1). Les sorties (*out*) imitent la friction naturelle.
5. **Décalage progressif** : ne jamais animer 20 lettres ou 10 cartes au même instant. Le *stagger* (point de départ au début, au centre ou aléatoire) donne une vague naturelle « premium ».
6. **Animer l'essentiel** : contradiction entre « tout animer » (sites primés) et « n'animer que ce qui guide l'œil ». **Arbitrage :** animation guidée par un but (hiérarchie, état, récompense) ; un site créatif peut aller plus loin, jamais au détriment de la tâche principale.
7. **Respecter `prefers-reduced-motion`** (fondus courts, aucun mouvement ample) ; voir `responsive-accessibilite-performance.md`.

## 2. Déclencheurs ScrollTrigger

- **Points de déclenchement** : exprimer *début* et *fin* par « position de l'élément + position dans la fenêtre » (ex. *top 80 %* = quand le haut de l'élément atteint 80 % de la hauteur de l'écran). Apparition standard : début *top 80 %*, fin *top 20 %* ou *bottom center*. Section épinglée : début *top top*, fin *+= 200 %*. Sans point de déclenchement, l'animation joue au chargement, alors que l'élément est encore caché.
- **Repères (*markers*)** : activés en développement, **désactivés avant la mise en ligne**.
- **Ancrage (*pin*)** : la section reste fixe pendant que le contenu évolue (modèles 3D, cartes qui défilent horizontalement, masques). Durée d'ancrage : **+= 100 % à +=300 %** de hauteur d'écran (ou 800 px). Prévoir la distance, sinon l'animation s'emballe.
- **Espace d'ancrage (*pinSpacing*)** : l'espace automatique cause chevauchements et grands trous ; si la section suivante porte sa propre marge de compensation (**150 à 300 vh**), désactiver l'espace automatique.
- **Responsive (*matchMedia*)** : règles distinctes par largeur (≥ 992 px : ancrage vertical, parallaxe, 3D ; ≤ 991 px : carrousel horizontal natif, déplacements réduits). Jamais de translation fixe de 500 px sur mobile.
- **Frameworks (React, Next, Vue)** : animer dans le hook officiel (`useGSAP`) ou un contexte GSAP, et **nettoyer au démontage**, sinon les écouteurs de scroll restent actifs (fuites mémoire).
- **Suivi du curseur** : utiliser la fonction optimisée de mise à jour continue (*quickTo*), pas une nouvelle animation à chaque mouvement de souris ; inertie **0,4 à 0,6 s** (axe X) et **0,6 à 0,8 s** (axe Y).

## 3. Catalogue d'effets (avec leurs valeurs)

| Effet | Valeurs clés | Précautions |
|---|---|---|
| **Texte découpé (*SplitText*)** par mots ou par lignes, dans un conteneur qui masque le débordement ; départ décalé de 100 % vers le bas avec opacité 0 | Stagger voir §1 | Jamais un paragraphe entier en fondu brut |
| **Micro-interactions au survol** | Échelle **1,02 à 1,05** sur cartes ; **0,95** à l'enfoncement ; texte de 70 % à 100 % d'opacité ; **0,2–0,3 s** ; `cursor: pointer` | Jamais effacer, assombrir ou rendre transparent au survol |
| **Dessin de tracé SVG au scroll** | Mesurer la longueur du tracé, partir de « tout masqué » et animer jusqu'à « tout dessiné » en *scrub* | Fil conducteur visuel (ligne, flèche, itinéraire) |
| **Séquence d'images sur canvas** (style Apple) | **100 à 280 images** numérotées ; courbe *none* ; *scrub* **0,5** ou *true* ; canvas collant | Pas au-dessus de la flottaison ; fallback statique sur mobile |
| **Préchargeur** | Compteur ou panneaux qui disparaissent en cascade (**0,1 à 0,2 s**, *power2.out* ou *power4.out*) | Passer le conteneur en `display: none` / `pointer-events: none` à la fin (sinon les clics sont bloqués) |
| **Cartes 3D qui pivotent** | Perspective **700 à 1000 px** ; rotation **180°** ; faces en `backface-visibility: hidden` et `transform-style: preserve-3d` | Sans masquage du verso, le texte inversé apparaît |
| **Inclinaison selon la vitesse de scroll** (*velocity skew*) | Inclinaison verticale bornée entre **-10° et +10°** ; retour en **0,8 s** | Toujours borner (clamp), sinon texte illisible |
| **Révélation par masque circulaire** | De *circle(6 % au centre)* ou *0 %* à *circle(100 %)* ou *400 %* ; *scrub* **1 à 1,5** ; ancrage | Masques complexes lourds pour le GPU sur mobile |
| **Animations réversibles** (menus, modales) | **Une seule** timeline en pause : jouer à l'ouverture, **inverser** à la fermeture ; **0,3–0,6 s** ; *power2.inOut* ou *back.inOut* | Pas deux animations distinctes (elles se chevauchent) |
| **Cartes empilées** | Épinglage sans espace automatique ; carte recouverte de **1,0 à 0,90–0,95** d'échelle et opacité **0,5–0,6** | Espace automatique = trous blancs |
| **Ruban infini** (*marquee*) | Boucle de **10 à 20 s** ; accélération de **×2 à ×4** pendant le scroll, retour progressif à la vitesse de croisière | Ne pas arrêter le ruban à l'arrêt du scroll |
| **Parallaxe multi-calques** | Fond **-10 % à -20 %** ; contenu **0 %** ; premier plan **+50 % à +200 %** (sens opposé) | Rester sous **300 px** : au-delà, éléments hors conteneur et mal de mer |
| **Moment *peak*** | Un seul moment d'intensité maximale dans le parcours (loi de Peak-End) | Ne pas disperser les effets partout |

## 4. Performance et repli

- **Fallback statique** : sous **768 px** ou sur appareil lent, remplacer séquences d'images, vidéos au scroll et 3D par une **image fixe WebP/JPG**. 200 images HD ou un fichier 3D de 50 Mo ne doivent pas arriver sur un smartphone en réseau limité.
- **Lourd = plus bas dans la page** : réserver canvas et 3D aux sections inférieures pour préserver le chargement initial.
- **Contradiction** (3D/parallaxe immersifs **ou** vitesse de chargement : perte de **7 % de conversions par seconde** de retard, chiffre souvent cité). **Arbitrage :** site créatif = effets forts mais avec repli ; landing de conversion ou SaaS = sobriété et vitesse.
- Visuels de fond animés : vidéos de **4 à 8 s** en boucle, compressées, sans mouvement de caméra agressif qui gêne la lecture.

## 5. Bibliothèques utiles

GSAP (ScrollTrigger, SplitText, Observer), Lenis, Locomotive Scroll, Three.js, Motion.dev, Rive, Unicorn Studio (shaders), Webflow (interactions et GSAP), React Bits, Magic UI, Coconut UI.

## 6. Checklist animation

☐ Scroll natif intact, aucun scrolljacking ☐ Durées dans les plages (0,15–0,3 / 0,5–1,0 s) ☐ Easings « out », jamais linéaire ☐ Stagger sur tout groupe ☐ Points de déclenchement testés, repères désactivés ☐ Version mobile et repli statique ☐ Mouvement réduit respecté ☐ Animations nettoyées au démontage ☐ Aucun effet lourd au-dessus de la flottaison ☐ Un seul moment *peak*
