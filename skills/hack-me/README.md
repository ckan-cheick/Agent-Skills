# hack-me

Un skill pour tester la résistance de **vos propres** applications avant la mise en production. Il lance des preuves de concept contrôlées, puis produit un tableau de bord HTML avec les failles et leurs corrections.

## Avant de commencer

1. Remplissez [`reference/scope.md`](reference/scope.md) : cochez la déclaration d'autorisation et listez vos cibles. Sans cela, aucun test n'est lancé.
2. Installez les skills de test depuis [mukul975/Anthropic-Cybersecurity-Skills](https://github.com/mukul975/Anthropic-Cybersecurity-Skills) (Apache 2.0, projet indépendant). `hack-me` les choisit mais ne les contient pas.

## Limites

- Uniquement des cibles qui vous appartiennent ou que vous êtes autorisé à tester.
- Jamais en production, aucune action destructrice, aucune exfiltration de données réelles.

Tester un système sans autorisation est illégal dans la plupart des pays.
