# Workflow — Cycle de vie d'un événement

## 1. Création

Le responsable sportif crée et prépare l'événement sur le site de sa section de compétition.

État local indicatif : `draft`.

## 2. Soumission

Le responsable sportif déclenche explicitement la soumission à Belairmodels.

Aucun autre utilisateur du site sportif n'est habilité à effectuer cette action dans le modèle retenu.

## 3. Réception centrale

Belairmodels :
- authentifie le site source ;
- vérifie que la section correspond aux credentials ;
- valide les données ;
- retrouve un éventuel événement existant via son identifiant source ;
- crée ou met à jour la représentation centrale.

L'événement reçu attend une décision éditoriale.

## 4. Modération

L'éditeur LBA peut :
- approuver et publier ;
- refuser ;
- demander une correction.

Les détails de l'interface et des statuts restent à spécifier.

## 5. Modification d'un événement publié

Le site source transmet une nouvelle version.

**VALIDÉ :** l'éditeur LBA choisit si la modification nécessite une nouvelle validation.

**PROPOSITION :** afficher un comparatif des valeurs précédentes et nouvelles pour aider la décision.

Il faudra préciser si une modification considérée comme mineure peut être publiée immédiatement et comment cette décision est enregistrée.

## 6. Annulation

Une annulation doit être transmise à Belairmodels.

Un événement annulé ne doit pas être physiquement supprimé. Il peut rester visible avec une mention « Annulé », selon les règles d'affichage à définir.

## 7. Synchronisation et publication

Les deux notions sont indépendantes :
- La synchronisation indique si les données ont été reçues correctement.
- La publication indique si l'événement est approuvé et visible publiquement.

Une synchronisation réussie ne signifie pas que l'événement est publié.
