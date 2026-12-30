# Périmètre autorisé — hack-me

> Ce fichier définit les **seules** cibles que `hack-me` a le droit de tester.
> Tout ce qui n'est pas listé ici est hors périmètre : le skill ne doit
> **jamais** lancer d'action offensive contre une cible absente de cette liste.
> Tu es responsable de ne déclarer ici que des ressources **que tu possèdes
> ou que tu es explicitement autorisé à tester**, en local ou en staging,
> jamais en production et jamais la ressource d'un tiers.

## Déclaration d'autorisation

Cochez les trois cases vous-même. Tant qu'elles ne le sont pas, aucun test n'est lancé.

- [ ] Les cibles ci-dessous m'appartiennent ou j'ai une autorisation écrite de les tester.
- [ ] Les tests sont réalisés **avant mise en production**, à des fins de durcissement.
- [ ] But = trouver → prouver → documenter → corriger. Pas d'impact réel, pas d'exfiltration réelle.

## Cibles applicatives (app web / API)

| # | Nom | URL / hôte | Environnement | Remarque |
|---|-----|------------|---------------|----------|
| 1 | _(à remplir)_ | _(à remplir)_ | _(local ou staging)_ | |

## Cibles infra (conteneurs / VM / cloud)

| # | Nom | Adresse / identifiant | Type | Remarque |
|---|-----|-----------------------|------|----------|
| 1 | _(à remplir)_ | _(à remplir)_ | _(conteneur, VM, réseau de test)_ | |

## Exclusions explicites (NE JAMAIS toucher)

- Toute adresse/domaine absent des tableaux ci-dessus.
- Tout environnement de **production**.
- Tout service tiers (fournisseurs cloud au-delà de mon compte, APIs externes,
  domaines que je ne possède pas).
- Toute action destructrice irréversible (suppression de données réelles,
  rançongiciel réel, DoS prolongé). Les preuves de concept doivent être
  non destructrices et réversibles.

## Intensité par défaut

- Mode : `poc` (preuve de concept — démontrer la faille sans l'armer).
- Jamais : exfiltration réelle de données, déni de service prolongé,
  persistance laissée en place, pivot hors périmètre.
