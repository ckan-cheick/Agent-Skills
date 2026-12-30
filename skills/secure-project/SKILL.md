---
name: secure-project
description: "Point d'entrée pour la sécurité d'un projet : choisit les skills de cybersécurité adaptés dans un catalogue de 818 skills, les enchaîne et réunit les résultats dans un seul rapport. À utiliser pour auditer, scanner, durcir ou protéger une application, une API, un conteneur ou une infrastructure cloud, et pour la conformité, l'analyse forensique, le threat hunting ou la réponse à incident."
license: Apache-2.0
---

# secure-project — orchestrateur de sécurité (818 skills)

Ce skill ne fait pas le travail lui-même : il **choisit et enchaîne** le ou les
skills spécialisés les plus pertinents parmi un catalogue de 818 skills de
cybersécurité (dépôt [`mukul975/Anthropic-Cybersecurity-Skills`](https://github.com/mukul975/Anthropic-Cybersecurity-Skills), à installer à part), puis fusionne
leurs résultats en un seul rapport cohérent pour l'utilisateur.

Catalogue complet : [`reference/catalog.md`](reference/catalog.md) — une ligne
par skill au format `nom | sous-domaine | description`. Ne jamais lire ce
fichier en entier (trop volumineux) : toujours le chercher avec l'outil de
recherche de contenu (Grep / ripgrep) par mot-clé.

Répartition par sous-domaine (pour s'orienter rapidement, sans grep) :
cloud-security (66), threat-hunting (58), threat-intelligence (52),
network-security (43), web-application-security (42), digital-forensics (41),
malware-analysis (39), identity-access-management (37), soc-operations (35),
red-teaming (33), container-security (33), security-operations (28),
ot-ics-security (28), api-security (28), incident-response (26),
vulnerability-management (25), penetration-testing (21), devsecops (18),
zero-trust-architecture (17), endpoint-security (17), cryptography (16),
phishing-defense (15), ai-security (14), mobile-security (13),
ransomware-defense (13), compliance-governance (10),
supply-chain-security (8), threat-detection (7), deception-technology (6),
et quelques sous-domaines plus petits (hardware/firmware, blockchain,
wireless, offensive-security, privacy-compliance, social-engineering, etc.).

## Déroulé

1. **Comprendre la demande.**
   - Question ciblée ("scanne les secrets exposés", "vérifie mes JWT") →
     une seule intervention suffit probablement.
   - Demande large ("sécurise mon projet", "audit complet", "protège cette
     appli") → orchestration de plusieurs skills (voir étape 2).

2. **Pour une demande large : sonder le projet avant de choisir.**
   Regarder rapidement la structure du répertoire courant pour détecter le
   contexte technique et en déduire les sous-domaines pertinents, par ex. :
   - `package.json` / `requirements.txt` / `go.mod` / `Cargo.toml` →
     dependency / supply-chain-security, devsecops (SCA, secrets scanning)
   - `Dockerfile` / `docker-compose.yml` → container-security
   - `.tf`, dossiers `terraform/`, configs cloud → cloud-security
   - routes API, OpenAPI/Swagger, GraphQL → api-security,
     web-application-security
   - code web (React, Django, Express, etc.) → web-application-security
   - CI/CD (`.github/workflows`, `.gitlab-ci.yml`) → devsecops
   - rien de tout ça / demande générale → prendre un socle par défaut :
     secrets scanning, dependency/SCA, configuration/hardening de base,
     API/web security si une appli est présente.

3. **Chercher les skills candidats dans le catalogue.**
   Grep `reference/catalog.md` avec les mots-clés du contexte détecté et/ou
   des mots de la demande de l'utilisateur (ex. : `jwt`, `secret`, `docker`,
   `kubernetes`, `sql injection`, `s3`, `terraform`, `dependency`, `xss`...).
   Lire les lignes correspondantes (`nom | sous-domaine | description`) et
   choisir les skills les plus adaptés.

4. **Filtrer par défaut sur le défensif.**
   Par défaut, privilégier les skills **défensifs / d'audit** (préfixes
   `detecting-`, `auditing-`, `performing-*-scan`, `implementing-`,
   `hardening-`, `scanning-`, `securing-`, `testing-for-*-vulnerabilities`,
   `conducting-*-assessment`, etc.).
   Ne jamais invoquer un skill clairement **offensif** (préfixes
   `exploiting-`, `attacking-`, `bypassing-`, `coercing-`, `relaying-`,
   `operating-*-c2`, `building-*-c2-infrastructure`, `performing-*-attack-
   simulation`, `red-teaming-llms-...`, etc.) sauf si l'utilisateur demande
   explicitement un test d'intrusion / red team autorisé sur son propre
   projet ou un engagement dont il a l'autorisation. Dans le doute, demander
   confirmation avant d'utiliser un skill offensif.

5. **Invoquer chaque skill retenu** avec l'outil d'invocation de skills de
   l'environnement (l'outil `Skill` dans Claude Code ; l'équivalent dans
   Antigravity), un par un. Limiter à 3–6 skills par passage pour rester
   gérable ; s'il y a plus de candidats pertinents, traiter les plus
   critiques d'abord et proposer de continuer avec le reste ensuite.

6. **Fusionner en un seul rapport** pour l'utilisateur :
   - Résumé exécutif (2–3 phrases : ce qui a été couvert, l'état général).
   - Constats groupés par criticité (Critique / Élevé / Moyen / Faible),
     chacun avec : skill utilisé, ce qui a été trouvé, fichier/ligne si
     pertinent, remédiation concrète.
   - Ce qui n'a pas été couvert et pourquoit (hors scope, nécessite un accès
     ou une autorisation supplémentaire, etc.).
   - Ne pas simplement coller les sorties brutes des sous-skills les unes
     après les autres : les synthétiser.

7. Respecter les règles de sécurité globales de la session (tests
   d'autorisation, pas d'actions destructrices, pas de scan de cibles tierces
   non autorisées, etc.) — ce skill ne les remplace pas.

## Sources officielles et mise à jour

La documentation officielle fait foi : ce skill peut avoir pris du retard sur les outils qu'il couvre.

**Quand vérifier la doc** (pas à chaque fois) :
- tu n'es pas sûr d'une API, d'un paramètre, d'une option ou d'une signature ;
- la fonctionnalité dépend d'une version (nouvelle version majeure, dépréciation, migration) ;
- une erreur de compilation ou d'exécution contredit ce skill ;
- le projet utilise une version plus récente que celle supposée ici.

Ne relis pas la doc pour ce qui est stable et que tu maîtrises déjà.

**Comment** : regarde d'abord la version utilisée par le projet (fichier de dépendances ou lockfile), puis lis la page la plus précise parmi les liens ci-dessous (WebFetch, ou un MCP de documentation s'il est disponible). Quand une page a changé ta décision, cite-la dans ta réponse.

**Si la doc contredit ce skill** :
1. Suis la doc pour la tâche en cours.
2. Ne modifie pas ce skill toi-même.
3. En fin de tâche, signale l'écart : « Skill `secure-project` à mettre à jour : il dit X, la doc dit maintenant Y (lien) », et propose la modification.
4. Si l'utilisateur accepte, prépare une issue ou une pull request sur https://github.com/ckan-cheick/Agent-Skills.

### Liens officiels

- OWASP Top 10 : https://owasp.org/www-project-top-ten/
- OWASP ASVS : https://owasp.org/www-project-application-security-verification-standard/
- OWASP Cheat Sheet Series : https://cheatsheetseries.owasp.org/
- OWASP API Security Top 10 : https://owasp.org/www-project-api-security/
- OWASP Mobile Top 10 : https://owasp.org/www-project-mobile-top-10/
- MITRE ATT&CK : https://attack.mitre.org/
- Vulnérabilités : https://nvd.nist.gov/, https://osv.dev, https://github.com/advisories
- Vulnérabilités exploitées (CISA KEV) : https://www.cisa.gov/known-exploited-vulnerabilities-catalog

Exception : pour les vulnérabilités (CVE, versions affectées, correctifs), vérifie **toujours** les bases à jour, car ces données changent chaque jour. Consulte aussi la page sécurité de la doc officielle du framework audité (Next.js, NestJS, Laravel, Flutter…).
