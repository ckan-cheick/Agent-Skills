# 03. Validation du Problème & Filtre Anti-Fake (The Anti-Fake Gate)

> *"La première règle de la validation produit : les gens sont polis, ils veulent vous faire plaisir, et ils mentent dans les sondages. Ne mesurez jamais ce qu'ils disent qu'ils feraient ; mesurez ce qu'ils font déjà."*

---

## 1. L'Étude de Cas Fondatrice : Le Fiasco Bumble AI (78% vs 10%)

Exemple souvent cité (chiffres rapportés, à prendre comme ordre de grandeur) : l'équipe produit de Bumble a interrogé ses utilisateurs sur une nouvelle fonctionnalité de matching assistée par intelligence artificielle :
- **78% des répondants** ont affirmé qu'ils trouvaient l'idée "géniale", qu'ils "l'utiliseraient absolument" et qu'elle "résoudrait leur anxiété sociale".
- Après 6 mois d'ingénierie lourde, de modèles LLM et de déploiement en production : **à peine 10% à 15% des utilisateurs actifs ont un jour cliqué sur la fonctionnalité**, et moins de 3% sont devenus récurrents.

### Pourquoi ce gouffre ?
1. **Le biais de conformité et de politesse** : Poser une question hypothétique ("Aimeriez-vous une IA qui...") ne coûte rien à l'utilisateur. Répondre "Oui" est valorisant.
2. **L'illusion cognitive** : Les gens idéalisent leur comportement futur.
3. **Le coût de changement et la friction réelle** : Dans la vie réelle, déclencher une fonction IA ajoute une charge mentale et brise l'authenticité de la conversation humaine.

**La Loi du Product Engineer** : 
$$\text{Intention Déclarée (Sondage)} \neq \text{Action Révélée (Comportement Réel)}$$

---

## 2. Le Protocole "The Mom Test" (Rob Fitzpatrick)

Pour valider un problème sans récolter de faux positifs (même auprès de sa propre mère) :

```
┌────────────────────────────────────────────────────────────────────────┐
│ RÈGLE 1 : Ne jamais parler de votre idée de solution.                  │
│ RÈGLE 2 : Poser des questions uniquement sur le passé et le présent.   │
│ RÈGLE 3 : Parler de la vie de l'utilisateur, pas de vos fonctionnalités│
└────────────────────────────────────────────────────────────────────────┘
```

### Le Tableau de Traduction des Questions (Anti-Fake)

| Question Dangereuse (Génère du Faux) | Question Anti-Fake Réelle (Révèle la Vérité) | Ce qu'on cherche à vérifier |
| :--- | :--- | :--- |
| *"Pensez-vous que cette idée d'application serait utile ?"* | *"Racontez-moi la dernière fois où vous avez été confronté à cette situation. Comment avez-vous fait ?"* | Le problème s'est-il produit récemment ou est-ce une chimère théorique ? |
| *"Combien seriez-vous prêt à payer pour ce service ?"* | *"Combien dépensez-vous actuellement (en logiciels, consultants ou temps d'équipe) pour régler ce point ?"* | Y a-t-il un budget alloué et une douleur financière mesurable ? |
| *"Aimeriez-vous qu'une IA automatise vos rapports ?"* | *"À quand remonte le dernier rapport que vous avez produit ? Pourquoi l'avez-vous fait ? Qui l'a lu ?"* | Le livrable a-t-il une quelconque valeur pour le destinataire ? |
| *"Utiliseriez-vous une fonctionnalité qui fait X ?"* | *"Qu'avez-vous déjà essayé pour résoudre X ? Qu'est-ce qui n'allait pas avec ces outils ?"* | Si l'utilisateur n'a rien cherché, la douleur est trop faible. |

---

## 3. Le Filtre des 4 "U" de Michael Skok (Harvard / Matrix Partners)

Un problème ne justifie un investissement d'ingénierie que s'il valide les 4 critères suivants :

```
             ┌───────────────────────────────────────────────┐
             │ 1. UNWORKABLE (Bloquant / Non viable)         │
             │    Le statu quo conduit à une impasse ou à    │
             │    une perte de chiffre d'affaires directe.   │
             └───────────────────────┬───────────────────────┘
                                     │
             ┌───────────────────────▼───────────────────────┐
             │ 2. UNAVOIDABLE (Inévitable / Obligatoire)     │
             │    Lié à une contrainte légale, fiscale,      │
             │    ou une transformation inéluctable du marché│
             └───────────────────────┬───────────────────────┘
                                     │
             ┌───────────────────────▼───────────────────────┐
             │ 3. URGENT (Urgence temporelle)                │
             │    Dans le top 3 des priorités du trimestre  │
             │    du décideur (pas un "projet pour plus tard"│
             └───────────────────────┬───────────────────────┘
                                     │
             ┌───────────────────────▼───────────────────────┐
             │ 4. UNDERSERVED (Mal desservi)                 │
             │    Aucune solution existante ne résout le     │
             │    problème de manière simple et économique.  │
             └───────────────────────────────────────────────┘
```

Si le problème n'est ni *Unworkable* ni *Urgent*, les prospects ajourneront leur décision indéfiniment.

---

## 4. Les 5 Techniques de Test de Demande SANS Code (Pre-Code Validation)

Avant d'écrire une seule ligne d'infrastructure ou de logique métier :

### 1. Le Test de la Fausse Porte (*Fake Door / Painted Door*)
- Placer un bouton ou un menu menant vers la fonctionnalité dans l'interface existante.
- Au clic : afficher un message élégant : *"Nous finalisons cette fonctionnalité pour les premiers utilisateurs bêta. Laissez votre email pour être notifié sous 48h."*
- **Métrique** : Mesurer le taux de clic réel sur le bouton. Si moins de 5% des utilisateurs actifs cliquent, la fonctionnalité est un échec prévisible.

### 2. Le MVP Concierge
- Réaliser le travail manuellement pour 5 à 10 clients.
- Si le produit promet un tri automatique de factures par IA, le Product Engineer trie manuellement les factures reçues par email pendant 2 semaines.
- Permet de comprendre intimement chaque cas limite (*edge case*) avant de concevoir l'algorithme.

### 3. Le Magicien d'Oz (*Wizard of Oz*)
- L'interface utilisateur semble 100% autonome et automatisée.
- En coulisses, des humains exécutent les tâches en tâche de fond.
- Permet de valider l'adoption et la rétention sans développer d'API ni de pipeline IA complexe.

### 4. La Landing Page avec Précommande ou Dépôt (€)
- Pour un nouveau produit autonome : concevoir une landing page décrivant la proposition de valeur avec un bouton Stripe de précommande ou de réservation (ex: 10 € remboursables).
- L'argent versé est la seule preuve d'intérêt irréfutable. Tout le reste n'est que conversation.

### 5. L'Audit des Solutions de Contournement (*Workaround Hunting*)
- Observez les fichiers Excel, les Google Sheets bardés de formules complexes, les canaux Slack improvisés ou les scripts Zapier bricolés par les équipes opérationnelles.
- Si un utilisateur bricole un Google Sheet pendant 4 heures par semaine pour pallier un manque, vous tenez un problème rentable à industrialiser.
