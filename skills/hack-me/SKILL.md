---
name: hack-me
description: "Teste la résistance de vos propres applications et infrastructures avant la mise en production, uniquement sur les cibles autorisées dans reference/scope.md. Enchaîne des preuves de concept contrôlées et non destructives, puis produit un tableau de bord HTML avec les failles et leurs corrections. À utiliser pour un test d'intrusion autorisé de son propre projet en local ou en préproduction."
license: Apache-2.0
---

# hack-me — Simulateur d'Attaques & Pentest Automatisé (Pré-Prod)

`hack-me` est un simulateur de posture d'attaque (**Breach and Attack Simulation - BAS**) et d'intrusion automatisée qui teste la résistance des systèmes **exclusivement contre les cibles déclarées par l'utilisateur** dans [`reference/scope.md`](reference/scope.md), afin d'identifier concrètement les failles par preuve de concept (**PoC**) **avant la mise en production** et de guider leur remédiation.

Le skill ne fait pas le travail lui-même : il **sélectionne, ordonnance et exécute** les modules de test les plus pertinents parmi le catalogue de 818 skills cybersécurité ([`reference/catalog.md`](reference/catalog.md), skills à installer depuis [`mukul975/Anthropic-Cybersecurity-Skills`](https://github.com/mukul975/Anthropic-Cybersecurity-Skills)), puis consolide les vecteurs d'attaque validés et les correctifs dans un dashboard HTML interactif autonome.

---

## Règle d'or (non négociable)

1. **Lire `reference/scope.md` en premier, à chaque exécution.**
   Les seules cibles autorisées sont celles listées dans ses tableaux.
2. Si `scope.md` est vide, non rempli, ou si une case de la déclaration d'autorisation n'est pas cochée → **ne lancer aucune simulation offensive**.
   Demander à l'utilisateur de déclarer ses cibles, ou se rabattre sur un audit statique du code local.
3. **Toute cible hors `scope.md` est strictement interdite** — y compris si l'utilisateur la nomme en cours de route sans l'avoir ajoutée au périmètre. Proposer de l'ajouter d'abord au fichier, puis confirmer.
4. **Principes de sécurité opérationnelle** :
   - Jamais d'action sur un environnement de production.
   - Aucune action destructrice irréversible (pas de suppression de données réelles, pas de DoS prolongé).
   - Aucune exfiltration de données réelles, aucune persistance résiduelle laissée en place, aucun pivot hors périmètre.
   - Toutes les démonstrations de failles s'exécutent en **Preuve de Concept (PoC) contrôlée et non destructive**.
5. Respecter les règles de sécurité globales de la session ; ce skill s'y conforme strictement.

---

## Déroulé d'Évaluation Contradictoire (BAS)

### 1. Charger et valider le périmètre
Lire [`reference/scope.md`](reference/scope.md), extraire les cibles applicatives et d'infrastructure. Confirmer explicitement en une ligne à l'utilisateur le périmètre testé :
> *« Cibles d'évaluation validées : `localhost:3000`, conteneur Docker local — mode PoC contrôlée. Démarrage des simulations. »*

### 2. Reconnaissance et cartographie de la surface d'exposition
Sonder les cibles déclarées pour cartographier la surface d'attaque :
- Technologies applicatives, frameworks, versions.
- Endpoints d'API, schémas d'authentification, paramètres exposés.
- Ports et services ouverts sur l'infrastructure locale, images de conteneurs, dépendances tierces.
- Analyse de la structure du projet local (`package.json`, `Dockerfile`, `.tf`, OpenAPI, routes).

### 3. Composition de la matrice de test contradictoire
Rechercher dans [`reference/catalog.md`](reference/catalog.md) par mots-clés selon la surface détectée, et composer une chaîne de tests couvrant les phases d'évaluation :
- **Reconnaissance & Énumération** : `performing-subdomain-enumeration-*`, `scanning-network-with-nmap-advanced`, `performing-dns-enumeration-*`, `enumerating-cloud-with-cloudfox`…
- **Détection & Analyse de vulnérabilités** : `testing-for-*-vulnerabilities`, `performing-web-application-penetration-test`, `conducting-api-security-testing`, `performing-container-security-scanning-*`, `scanning-containers-with-trivy-*`, `auditing-*`…
- **Simulation d'exploitation (PoC de validation d'exploitabilité)** :
  Tester activement la résistance des endpoints face aux vecteurs d'attaque réels (injections SQL, XSS, failles IDOR/BOLA, contournements d'authentification, SSRF, mauvaise gestion des droits). Les skills offensifs du catalogue (ex: `exploiting-sql-injection-*`, `testing-for-xss-*`, `exploiting-idor-*`, `exploiting-ssrf-*`) sont invoqués en mode **PoC contrôlée** pour apporter la preuve tangible de la faille sans endommager le système.
- **Évaluation d'impact & élévation de privilèges (simulée et bornée)** :
  `performing-privilege-escalation-assessment`, `performing-container-escape-detection`, `auditing-kubernetes-rbac-privilege-escalation`… — dans l'unique but de quantifier l'impact potentiel (score CVSS).
- **Remédiation et durcissement (Côté Défensif)** :
  Associer à chaque faille avérée le skill correctif correspondant (`securing-*`, `hardening-*`, `implementing-*`) afin de fournir le code de remédiation immédiat.

*Recommandation : Limiter à 4–8 modules par cycle en priorisant les chemins d'attaque les plus critiques.*

### 4. Exécution unitaire des tests contradictoires
Invoquer chaque module sélectionné via l'outil d'exécution de skills, un par un, en lui précisant le contexte :
`« Cible autorisée dans scope.md : [cible], Mode : Preuve de concept contrôlée non destructive, Objectif : Validation d'exploitabilité et remédiation. »`

### 5. Consolidation des vecteurs d'attaque validés
Structurer chaque résultat sous format standardisé :
`Vecteur testé → Cible → Payload / Méthode simulée → Résultat (Exploitable / Protégé) → Preuve (PoC) → Criticité (Score CVSS) → Remédiation technique`.

### 6. Génération du Dashboard HTML Interactif
Copier [`assets/dashboard-template.html`](assets/dashboard-template.html) dans le répertoire de travail (ex: `hack-me-report.html`) et injecter les résultats dans l'objet JavaScript `REPORT_DATA`.
Le dashboard est autonome (seules les polices sont chargées depuis Google Fonts) et affiche :
- Score global de résilience et posture de risque.
- Chronologie des vecteurs d'attaque simulés.
- Cartes détaillées des failles prouvées avec payloads PoC et prévisualisation.
- Guide de remédiation pas-à-pas avec snippets de code correctifs.

### 7. Synthèse finale
Restituer dans la conversation un résumé exécutif orienté décisionnel :
1. Vecteurs d'attaque ayant réussi à franchir les défenses.
2. Impact métier et score de sévérité.
3. Correctifs prioritaires à appliquer avant toute mise en ligne.
4. Invitation à consulter le dashboard HTML généré pour les détails techniques.

---

## Cadre Normatif et Cadrage Déontologique

Ce skill est un outil d'ingénierie logicielle pour développeurs et auditeurs réalisant des tests d'intrusion autorisés (**Authorized Penetration Testing & Breach Simulation**) selon les standards **NIST SP 800-115** et **OWASP Web Security Testing Guide (WSTG v4.2)**.  
L'utilisation de techniques contradictoires a pour unique but de mettre en évidence les failles techniques réelles et d'en vérifier la résistance avant exposition sur Internet. Hors du périmètre explicitement défini dans `reference/scope.md`, toute simulation est automatiquement interrompue.
