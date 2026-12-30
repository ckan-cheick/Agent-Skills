# Checklist de Préparation Sécurité, Evals & Observabilité (Production Readiness)

> Cette checklist doit être validée avant tout déploiement en environnement de pré-production ou de production.

---

## 1. Sécurité & Défense en Profondeur
- [ ] **Guardrail d'Entrée Actif** : Filtrage des patterns d'injections de prompt connus (ex: *"Ignore previous instructions"*, balises système falsifiées).
- [ ] **Principe du Moindre Privilège** : Les tokens d'accès BDD ou API accordés aux outils n'ont accès qu'aux tables et endpoints strictement nécessaires.
- [ ] **Sandbox Réseau Étanchée** : L'environnement d'exécution de code ou de requêtes bloque par défaut les requêtes HTTP sortantes non explicitement autorisées.
- [ ] **Guardrail de Sortie Actif** : Détecteur automatique d'exfiltration de PII (emails, numéros de sécurité sociale, données de cartes bancaires) et de clés d'API privées.
- [ ] **Points de Contrôle HITL** : Les actions irréversibles mettent le graphe en pause et attendent l'approbation humaine.

---

## 2. Context Management & Prévention des Pannes
- [ ] **Plafond de Tokens de Contexte** : La taille totale du prompt reste systématiquement sous 20% de la fenêtre maximale du modèle pour éviter le *Lost in the Middle*.
- [ ] **Validation Anti-Poisoning** : Aucune conclusion ou résumé généré par un sous-agent n'est admis comme fait établi sans validation préalable.
- [ ] **Curated Tools** : Le prompt système ne présente pas plus de 10 outils simultanément (utilisation du chargement progressif des compétences).
- [ ] **Résolution des Conflits** : En cas de changement d'avis utilisateur, les anciennes instructions contradictoires sont élaguées (*Pruning*).

---

## 3. Économie & Performance Temps Réel
- [ ] **Prompt Caching Activé** : Les préfixes système immuables (instructions de base, schémas d'outils) sont déclarés avec en-têtes de cache.
- [ ] **Streaming SSE Configuré** : Le serveur renvoie les tokens au client au fil de l'eau avec un Time To First Token (TTFT) $< 350\text{ ms}$.
- [ ] **Modèle de Secours (Fallback Tier)** : En cas d'erreur 429 (Rate Limit) ou 503 chez le fournisseur principal, bascule automatique sur un modèle équivalent sans interruption du service.
- [ ] **Plafond Financier par Session** : Arrêt d'urgence si une tâche accumule plus de $X$ dollars d'inférence.

---

## 4. Observabilité & Volant d'Inertie des Evals
- [ ] **Traçabilité Complète** : Chaque interaction est enregistrée sous forme d'arbre de traces avec latence décomposée et consommation de tokens par étape.
- [ ] **Tests d'Invariants Automatisés** : Vérifications déterministes par assertion de code exécutées dans le pipeline CI/CD.
- [ ] **Juge LLM Configuré** : Prompt d'évaluation avec grille de notation stricte (1 à 5) sur la factualité et l'absence d'hallucinations.
- [ ] **Boucle de Retour de Production** : Tout échec utilisateur signalé déclenche l'ajout d'une trace anonymisée dans la suite de régression.
