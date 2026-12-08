# Sprint Review V1

## Objectif du sprint
Livrer une application permettant d'ajouter, supprimer et terminer des tâches.

## Ordre de la démonstration
1. Scrum Master : objectif et backlog réalisé
2. Ajouter la tâche « Faire TP Agile »
3. Essayer d'ajouter une tâche vide (message d'erreur)
4. Marquer la tâche comme terminée
5. Supprimer la tâche
6. Montrer l'affichage mobile (F12, puis mode appareil)
7. GitHub : commits, branches, Pull Request (`git log --oneline`)

## Cas de test (à cocher après essai)
| Test | Résultat attendu | OK |
|---|---|---|
| Ajouter « Faire TP Agile » | La tâche apparaît | [ ] |
| Ajouter une tâche vide | Message d'erreur | [ ] |
| Terminer une tâche | Texte barré | [ ] |
| Supprimer une tâche | La tâche disparaît | [ ] |
| Recharger la page | Les tâches restent | [ ] |
| Tester sur mobile | Aucun débordement | [ ] |

## Réponses possibles au client
- **Pourquoi une fonctionnalité manque-t-elle ?** Le sprint visait d'abord les trois User Stories. Les autres demandes vont dans le Product Backlog.
- **Comment améliorer l'interface ?** Mode sombre, compteur, boutons plus grands sur mobile.
- **Où sont les données ?** Dans le navigateur uniquement, sans synchronisation entre appareils.

## Problèmes rencontrés
À compléter avec les problèmes réels de l'équipe (conflit Git, bug JS, CSS, organisation).

## Feedback
Exemples tirés de l'énoncé, à remplacer par les retours réels du client.

| Feedback | Priorité | Correction |
|---|---|---|
| Ajouter Dark Mode | Haute | Bouton de changement de thème |
| Ajouter compteur | Haute | Total, restantes, terminées |
| Corriger responsive | Moyenne | Boutons plus grands sur mobile |
