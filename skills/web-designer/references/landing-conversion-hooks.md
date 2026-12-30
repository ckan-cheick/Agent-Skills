# Landing pages, conversion, hooks forts

> Les chiffres de conversion sont des **résultats rapportés** par des praticiens (Alex Hormozi, Daniel Priestley, Chartbeat, Basecamp…), pas des garanties : à tester sur le projet.

## 1. Règle maison : un hook fort, toujours, qui entre en mouvement

Chaque hero, et chaque section clé, porte un **hook écrit** (titre court centré sur le bénéfice) **animé à l'entrée**.

- **Écrire** : titre de **1 à 5 mots** (7 maximum), bénéfice concret, verbe d'action. Jamais « Bienvenue sur… », « La meilleure plateforme de… », « Innovative solutions for modern businesses ». **Proposer 3 variantes** (sûre, audacieuse, curiosité) à l'utilisateur.
- **Ne jamais inventer** un chiffre, une note, un nombre de clients ou un délai. Sans donnée vérifiée : version sans chiffre et mention `[chiffre à fournir]`.
- **Animer** : le titre entre **mot par mot** (fondu + léger glissement vers le haut, texte révélé depuis un conteneur masqué), puis la phrase d'appui, puis le **CTA en dernier**. Valeurs : apparition de texte **0,5 à 1,0 s**, décalage par mot **0,01 à 0,08 s**, aucun délai > **1 s** sur le texte principal (voir `animations-scroll.md`). **Joué une fois** au chargement, **instantané** si l'utilisateur a demandé moins de mouvement, **jamais** bloquant (le texte est dans le HTML, lisible par les lecteurs d'écran et le SEO).
- Mots clés en **gras** (ou graisse supérieure), pas en couleur d'accent : l'accent est réservé aux CTA.
- **Hook = promesse unique.** Le même message dans le hero, la meta-description et les réseaux.

## 2. Formules d'accroche

| Formule | Modèle | Exemple (à adapter) |
|---|---|---|
| **« So that »** (+64 % de conversion dans l'exemple des panneaux solaires) | « [Service] afin que vous [résultat] afin que vous [bénéfice final] » | « Nettoyage de panneaux solaires afin qu'ils produisent plus et que votre facture baisse » |
| **Hook de frustration** | Nommer la douleur | « Marre de vous entraîner sans résultat ? » |
| **Hook de préparation** (*readiness*) | Demander s'ils sont prêts | « Prêt à dormir 7 heures d'affilée ? » → mène à une évaluation |
| **Sans X, Y, Z** (sous-titre) | Résultat **sans** l'effort ni le sacrifice | « Lancez une carrière bien payée, sans dette » + « avec un coach, du tutorat 24/7 et un soutien à vie » |
| **Résultat + délai** | [Résultat] + [quand] | « Dormez mieux dès ce soir » |
| **Perte** | Ce qu'on évite de perdre | « Ne ratez plus jamais un loyer » |
| **Curiosité** | Ce qu'on ne sait pas | « Ce que votre banque ne vous dit pas » |
| **Preuve sociale (vraie)** | Un fait vérifié | « Noté 4,8 par 120 000 personnes » *(seulement si c'est vrai)* |

**Les titres de sections (H2/H3)** sont rédigés comme si le visiteur ne lisait **aucun** paragraphe (*headline-only value prop*) : chaque titre est une promesse autonome. « How it works » devient « Obtenez votre première victoire financière en 7 jours » ; « What customers say » devient les résultats réels des clients ; « Nos fonctionnalités » est banni.

## 3. Le hero (80 à 90 % de l'effort)

Voir `layout-grilles-hero.md` pour la structure (4 fonctions, schéma en Z). Chiffres rapportés :
- **100 %** des visiteurs voient le hero ; **60 %** (jusqu'à 80 %) ne scrollent jamais plus bas ; **85 %** ne lisent rien d'autre ; **50 ms** pour forger une opinion ; **5 secondes** avant le retour arrière. Optimisation : **+130 %** de conversion rapportée en testant le seul hero.
- **Hero : Bank of America** (surchargé) **contre Mercury** (clair, proposition et CTA nets).
- **Étapes « comment ça marche » sous le hero : 3 ou 4 maximum** (au-delà, l'effort perçu remonte).
- **Bandeau de logos clients** juste sous le CTA, ou en ruban horizontal défilant avec fondu latéral ; **section de comparaison** « avant/après » avec coches vertes contre croix, colonne « avant » grisée (Basecamp, Koda).
- **Regards** des personnes sur les photos tournés vers le titre ou le CTA (**100 %**) : le cerveau suit le regard. Pas de photos de banque d'images qui fixent le vide.

## 4. Le bouton et ses abords

| Règle | Valeurs |
|---|---|
| **Bouton plein**, couleur d'accent unique réservée aux CTA | 100 % d'opacité ; jamais de bouton *ghost* pour l'action principale |
| **Libellé explicite** | « See Pricing », « Book a Demo », « Start Free Trial » ; pas « Submit », « Click Here », « Let's do this », « Heck yes » |
| **Micro-copie de réduction de risque sous le CTA** (+30 % rapporté) | « Gratuit pour toujours • Sans carte bancaire », badges « Remboursé sous 30 jours », « Installation rapide » |
| **CTA répété** | Tous les **2 à 3 écrans**, ou barre d'action collante (étude Chartbeat sur 25 millions de sessions : engagement et décision souvent dans les 2e et 3e sections) |
| **Un seul CTA principal** dans le hero | Pas deux libellés concurrents |

## 5. Preuve sociale, tarifs, capture

- **Mur d'amour** (*Wall of Love*) : captures réelles, photos avant/après, témoignages vidéo, regroupés (**+50 à +70 %** rapporté en passant du texte au visuel). **Pas** de carrousel à défilement automatique (peu cliqué), pas d'avis anonymes.
- **Tarifs** : **3 cartes maximum**, prix mensuel en grand, gain annuel (« Save 20 % »), ce que le plan supérieur apporte (Resend, Supabase). Voir `saas-dashboards.md` §6.
- **Évaluation interactive** (scorecard / quiz) à la place d'un formulaire de contact : **15 questions**, moins de **3 minutes**, résultats personnalisés ; **20 à 40 %** de conversion rapportée contre **2 à 5 %** pour une landing standard (Daniel Priestley, ScoreApp).
- **Tests A/B** : **un seul élément à la fois**, chaque semaine (d'abord le titre ou l'image du hero) ; il faut **40 000 à 50 000 visiteurs par mois** pour des tests classiques ; sous 10 000, les tests n'ont pas de signification statistique.

## 6. Contenu de page : ordre type d'une landing

1. Hero (hook + sous-titre « sans X, Y, Z » + CTA + micro-copie + logos).
2. Preuve ou comparaison (logos, avant/après).
3. Étapes « comment ça marche » (3–4), titres-promesses.
4. Fonctionnalités en bento (1 carte vedette) ou showcase à onglets.
5. Mur d'amour.
6. Tarifs (3 cartes) ou évaluation.
7. FAQ ; CTA final répété ; pied de page en 4–6 colonnes.

Un CTA tous les 2–3 écrans ; composition variée d'une section à l'autre.

## 7. Garde-fous

- **Pas de faux argument** : chiffres, avis, logos, compteurs. Un compte à rebours n'existe que si l'offre expire vraiment.
- Prix, durée, renouvellement et moyen d'annuler visibles.
- Pas de culpabilisation dans les contextes sensibles (santé, finances fragiles).
- Les gains rapportés (+64 %, +30 %, +130 %…) sont des **exemples rapportés par des tiers** : ne pas les promettre au client.

## 8. Vibrations sur le web

Les vibrations tactiles sont peu utiles sur le web : l'API de vibration n'est pas prise en charge par tous les navigateurs mobiles (notamment Safari sur iOS). **Ne pas en dépendre.** Pour une web app installée ou un site surtout consulté sur Android, une vibration brève peut accompagner un succès clé (envoi réussi), jamais les animations d'entrée, jamais en boucle. Sur de vraies apps mobiles : skill `mobile-designer`.
