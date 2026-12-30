# Processus de design web en 7 étapes, avec ou sans IA

Processus recommandé pour une landing page, un site créatif ou un dashboard SaaS, de l'idée au déploiement. Sauter l'étape 1 pour démarrer directement dans l'IA mène systématiquement à un design générique. Chaque étape a sa **liste de contrôle**.

## Étape 1 : cadrage, recherche et direction artistique

1. **Intention et promesse** : le résultat rêvé du prospect, ses frustrations, le message clé ; le rôle de la page (**80 à 90 % de l'effort sur la section hero** d'une landing page).
2. **Univers graphique** : tableau Pinterest de **100 pins minimum**, pyramide des références (jusqu'à l'imprimé, l'architecture, la nature) : `direction-artistique.md`.
3. **Structures et flux réels** : produits en production via Mobbin (ou Mobbin MCP), extension Hippo pour analyser le squelette et les espacements d'un site inspirant **sans copier ses images** : `inspiration-web.md`.

☐ L'univers repose sur des objets et métaphores du secteur, pas sur des modèles web génériques ? ☐ Références issues de produits réels plutôt que de maquettes Dribbble irréalistes ? ☐ « Ingrédients » restreints (1–2 polices, palette fermée) ?

## Étape 2 : wireframing et « Frankensteining »

Séparer **à 100 %** la structure (message et flux) de la décoration.
1. Assembler les meilleurs blocs de sites différents (hero, ruban de logos, grille Bento, preuve sociale), éventuellement avec un MCP de composants de wireframe (Reloom : 1000+ composants).
2. **Hiérarchiser** : landing page = titres de sections qui racontent une histoire autonome (*headline-only value prop*, chaque H2/H3 exprime un bénéfice) ; dashboard = **3 niveaux de lecture** (1 résumé/KPIs, 2 vues filtrées par onglets, 3 données brutes/modales).
3. Rédiger le **PRD** en parallèle si c'est une application.

☐ Hiérarchie évidente **en noir et blanc**, sans couleur ni image ? ☐ Hero avec ses 4 fonctions (règle des 5 secondes) ? ☐ Pas d'accumulation de cartes ? ☐ Grille 4pt/8pt et 1, 2 ou 3 colonnes de contenu principal ?

## Étape 3 : verrouiller le design system et cadrer l'IA

1. **Fichier de règles persistant** (`design.md` ou `agents.md`, à la racine), lu à chaque prompt : couleurs en hex/OKLCH (60-30-10 ; **60 % neutre teinté, 30 % structure, 10 % accent unique réservé au CTA**), polices nommées (« Use Satoshi for headings and DM Sans for body text »), espacements, rayon des coins, style des composants, règles d'animation, **interdictions** (Inter brute, dégradés violets/bleus, orbes `blur-3xl`, emojis).
2. **Starter kit** (Tailwind, shadcn/ui personnalisé, Next.js/React, variables de thème, fichier central des couleurs) : jamais un dossier vide.

☐ Codes couleur exacts et règles d'espacement dans le fichier ? ☐ Accent réservé aux CTA ? ☐ Fonds neutres **teintés (2 à 5 % de saturation)**, pas de noir/blanc purs ?

## Étape 4 : prototypage visuel

1. Brief de design (JSON-C) généré par un LLM à partir d'une capture du wireframe.
2. **Exploration multi-modèles** : même prompt sur v0, Cursor, Replit, Magic Patterns, Lovable, Antigravity (3 à 5 outils, jusqu'à 20 pistes) ; retenir les meilleurs composants de chacun.
3. **Finitions** : titres de **1 à 5 mots**, lettrage **-1 % à -3 %**, interlignage **1,1× à 1,2×** ; corps à gauche, **50 à 75 caractères** par ligne ; boutons au ratio **2:1** et fond plein pour le CTA.

☐ 1 à 3 **concepts concrets** plutôt qu'un moodboard abstrait pour un client non-designer ? ☐ Mobile : corps **16 px minimum**, cibles tactiles **52–64 px** pour les CTA ? ☐ Variation des pourcentages image/texte d'une section à l'autre ?

## Étape 5 : implémentation itérative (vibe coding guidé)

1. **Checkpoint Git/Replit** avant chaque section ; rollback immédiat si l'IA dégrade au lieu d'empiler des corrections.
2. **Prompts chiffrés et positifs** : « add 24px of padding », « reduce left and right padding by 32px », « increase heading to 48px semibold ».
3. **Assets de qualité** : bibliothèques de composants (Coconut UI, React Bits, Magic UI, Rive, Unicorn Studio) pour la 3D, le verre liquide, les cartes animées ; fonds **16:9** générés sur mesure puis animés en vidéo **de 4 à 8 s** (consigne de caméra : « subtly animate, do not move the camera »).
4. **Animations lourdes** (GSAP/ScrollTrigger) : jamais de séquence 3D ou canvas lourde **au-dessus de la flottaison** ; scroll natif (*scrub*, Lenis), aucune interception de la molette.

☐ L'IA modifie-t-elle **une seule section** à la fois ? ☐ Animations nettoyées proprement dans les frameworks (pas de fuite de mémoire) ? ☐ Images/vidéos compressées (**WebP < 300 Ko**) et chargées en différé (*lazy loading*) ?

## Étape 6 : raffinement anti-slop, micro-interactions, accessibilité

Les « 20 % de finition » où l'œil humain fait la différence.
1. **Nettoyage anti-slop** : cartes inutiles, bordures répétitives, emojis (→ icônes Lucide/Phosphor), sous-titres redondants (`ia-slop-et-erreurs.md`).
2. **États et micro-interactions** : **4 à 5 états** (défaut, survol, actif, désactivé, chargement) ; interface optimiste (suppression ou mise à jour instantanée) ; **toasts de 2–3 s**.
3. **Responsive et accessibilité** : CTA dans la zone du pouce ; grilles → carrousels horizontaux à calage CSS avec **10 % de la carte suivante** visible ; contraste **> 4,5:1** ; focus clavier net ; respecter le mouvement réduit.

☐ Libellés de boutons explicites (« Voir les tarifs », « Réserver une démo ») plutôt que « Submit » ? ☐ Tableaux : chiffres alignés à droite, textes longs tronqués ? ☐ Information jamais portée par la couleur seule ?

## Étape 7 : tests, audit à l'envers, déploiement

1. **Défilement inverse** : parcourir la page **de bas en haut** pour casser la routine de lecture et voir les défauts de marges, de hiérarchie et d'alignement.
2. **Tests d'interaction automatisés** (agent E2E type TestSprite connecté au serveur local) : clics, formulaires, erreurs JS ; rapport renvoyé à l'agent de code.
3. **Vrais smartphones** (iOS et Android), pas seulement l'émulateur du navigateur ; **test d'attention de 5 secondes** auprès d'un tiers (que retient-il en premier, en deuxième, quelle est l'action principale ?).
4. Build de production optimisée, puis déploiement (Vercel, Netlify, Hostinger).

☐ Scénarios E2E validés ? ☐ Chargement mobile **< 1 à 2 s** ? ☐ Promesse et bouton identifiés en **moins de 5 s** ?

## Outils et ressources

| Besoin | Outils |
|---|---|
| Références réelles dans l'IA | **Mobbin MCP** (plans payants) connecté à Claude ; **Hippo** (capture de structure) ; **Reloom MCP** |
| Génération | v0, Cursor, Replit, Lovable, Antigravity, Magic Patterns ; modèles Claude, GPT, Gemini |
| Palettes | **Coolors**, Anchor (capturer une palette à partir d'une vraie photo) |
| Composants | Coconut UI, React Bits, Magic UI, Rive, Motion.dev, Unicorn Studio |
| Visuels et vidéo de fond | ChatGPT, Gemini, Limura (images 16:9) ; Higsfield, Gemini Omni Flash, Vidu, Minimax (animation de 4 à 8 s) |
| Polices libres de droits | Font Share, The League of Movable Type, Font Fabric |
| Tests | TestSprite CLI avec Antigravity ou Cursor |

## Règles de l'IA à retenir

L'IA n'a pas de goût : **références visuelles + fichier de règles + prompts chiffrés + itérations courtes + édition humaine**. Un prompt géant « fais tout » détruit la structure et brûle des tokens.
