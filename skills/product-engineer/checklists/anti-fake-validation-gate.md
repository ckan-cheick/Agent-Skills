# Grille d'Élimination Anti-Fake (The Anti-Fake Gate)

> **MANDAT DU PRODUCT ENGINEER** : Vous avez le devoir formel de stopper net tout projet ou demande de feature qui ne valide pas cette grille. Aucun développement ne commence sur la base d'intuitions isolées ou de simples sondages déclaratifs.

---

## Les 10 Questions Éliminatoires Pré-Code

Pour chaque critère, cochez `OUI` ou `NON`. **Un seul `NON` impose un arrêt immédiat ou un retour sur le terrain.**

| # | Question de Contrôle Anti-Fake | Statut | Preuve Obligatoire à Fournir |
| :---: | :--- | :---: | :--- |
| **1** | **Comportement Passé Observé** : Avons-nous des preuves factuelles que des utilisateurs ont rencontré ce problème au moins 3 fois le mois dernier ? | [ ] OUI<br>[ ] NON | Citations et dates précises d'entretiens Mom Test. |
| **2** | **Bricolage Existant Détecté** : Les utilisateurs ont-ils déjà mis en place une solution de contournement imparfaite (Excel, scripts, emails manuels, post-its) ? | [ ] OUI<br>[ ] NON | Description de la méthode de fortune actuelle. Si rien n'est fait aujourd'hui, le problème n'est pas urgent. |
| **3** | **Budget ou Temps Alloué** : L'utilisateur dépense-t-il déjà de l'argent ou plus de 2h/semaine pour gérer ce problème ? | [ ] OUI<br>[ ] NON | Montant en € ou volume d'heures constaté. |
| **4** | **Rejet des Questions Hypothétiques** : Avons-nous banni toute validation basée sur "Aimeriez-vous..." ou "Achèteriez-vous..." ? | [ ] OUI<br>[ ] NON | Les données de validation ne reposent que sur des faits passés. |
| **5** | **Preuve de Fausse Porte ou Dépôt (€)** : Avons-nous testé l'appétence avec un Smoke Test (bouton Fake Door cliqué ou précommande payante) ? | [ ] OUI<br>[ ] NON | Taux de clic mesuré ($> 5\%$) ou nombre de précommandes fermes. |
| **6** | **Engagement Actif Obtenu** : Au moins 5 utilisateurs cibles ont-ils accepté de passer 45 min en visio pour tester le premier prototype brut ? | [ ] OUI<br>[ ] NON | Liste des 5 contacts engagés avec créneau calé. |
| **7** | **Non-Goals Strictement Définis** : Avons-nous listé au moins 3 fonctionnalités tentantes que nous REFUSONS de coder en V1 ? | [ ] OUI<br>[ ] NON | Liste des 3 Non-Goals actée par écrit. |
| **8** | **Tranche Verticale Réduite** : La V1 peut-elle être construite et testée par un premier utilisateur en moins de 10 jours de dev ? | [ ] OUI<br>[ ] NON | Si l'estimation dépasse 2 semaines, redécouper le scope. |
| **9** | **Métrique de Falsification Fixée** : Savons-nous exactement quel chiffre ou comportement nous prouvera que l'idée est un échec ? | [ ] OUI<br>[ ] NON | Définition du seuil d'échec (ex: $< 30\%$ d'activation). |
| **10**| **Alternative Buy vs Build Évaluée** : Avons-nous vérifié qu'un SaaS ou une bibliothèque open-source n'offre pas déjà 90% de cette valeur pour 20 €/mois ? | [ ] OUI<br>[ ] NON | Si un outil prêt à l'emploi existe et que ce n'est pas notre cœur de différenciation, nous achetons. |

---

## Verdict de la Gate

```
[ ] VALIDATION CONFIRMÉE (10/10 OUI) ──► Autorisation d'écrire le PRD et de lancer le Spike.
[ ] REFUS FERME (< 10 OUI)          ──► STOP DÉVELOPPEMENT. Retourner interroger les utilisateurs.
```
