# Vérification visuelle avant livraison

Ne jamais livrer une page sans l'avoir **vue**. Cette étape se fait avec le navigateur de l'agent (intégré, extension ou serveur MCP comme Playwright) ; sans navigateur, le dire clairement et lister les vérifications à faire à la main.

## 1. Méthode

1. **Ouvrir la page** (serveur local ou fichier) dans le navigateur.
2. **Captures à 4 largeurs** : **390 px** (téléphone), **768 px** (tablette), **1280 px** (portable), **1920 px** (grand écran). Défiler toute la page, pas seulement le haut.
3. **Les deux thèmes** si le site a un mode sombre (voir `couleurs-themes.md`).
4. **Le mouvement** : recharger pour observer l'entrée du hero, défiler pour voir les apparitions, survoler/appuyer les boutons. Vérifier aussi avec la préférence « réduire les animations » activée.
5. **Le clavier** : parcourir à la touche Tab, vérifier que le focus est toujours visible et que l'ordre est logique.
6. **La console** : aucune erreur, aucune image ou police introuvable.

## 2. Ce qu'on regarde sur chaque capture

| Axe | Questions |
|---|---|
| **Hiérarchie** | Le regard va-t-il d'abord au hook, puis au CTA ? Test des **5 secondes** : comprend-on quoi, pour qui, quoi faire ? |
| **Espacement** | Rythme régulier sur la grille 4/8 pt ? Sections aérées ? Pas de bloc collé ? |
| **Typographie** | Pas de ligne > 75 caractères, pas de texte < 14 px (12 px dashboards), titres à la bonne échelle, pas de veuve disgracieuse |
| **Contraste** | 4,5:1 sur le texte courant, 3:1 sur le grand texte et les composants ; lisible aussi en mode sombre |
| **Cibles** | Boutons ≥ 40–48 px, CTA mobile 52–64 px, écarts 12–16 px |
| **Débordements** | Pas de défilement horizontal, pas de texte coupé, images dans leur cadre |
| **Images** | Nettes, pas étirées, poids raisonnable (< 300 Ko), `alt` présents |
| **AI slop** | Passer la liste de `ia-slop-et-erreurs.md` : cartes en excès, bordures, dégradés néon, emojis, sous-titres redondants… |
| **Cohérence** | Un seul accent, une seule bibliothèque d'icônes, mêmes rayons, mêmes ombres |

## 3. Corriger puis revérifier

- Corriger **les trois problèmes les plus visibles** d'abord, rouvrir, comparer.
- **Maximum 3 boucles** ; au-delà, signaler à l'utilisateur ce qui reste et pourquoi.
- Ne jamais déclarer « vérifié » sans l'avoir réellement ouvert : écrire « non vérifié visuellement » sinon.

## 4. Rapport final (court)

- Largeurs et thèmes testés.
- Problèmes trouvés / corrigés / restants.
- Points à valider avec l'utilisateur (copie, chiffres, images à fournir).

## 5. Vérifications de performance rapides

☐ Temps de chargement perçu < 2 s sur mobile ☐ Images WebP/AVIF et chargement différé sous la flottaison ☐ Pas de police superflue (2 familles max) ☐ Effets lourds hors de la première vue ☐ Repli statique sous 768 px pour les séquences lourdes
