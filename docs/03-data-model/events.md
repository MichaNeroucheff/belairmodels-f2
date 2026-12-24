# Modèle de données — Events

## 1. Principes

Un événement est créé et géré sur le site sportif de sa section de compétition. Lorsqu'il est soumis, Belairmodels reçoit une représentation fédérale de cet événement.

Il ne s'agit pas de deux événements métier indépendants : les deux enregistrements sont reliés par une référence source stable.

## 2. Informations métier identifiées

Champs mentionnés pour un événement :
- Date de début.
- Date de fin.
- `competitionSections` : Sections de compétition concernées (F3B, F3A, F9U, etc.).
- Club organisateur / lieu d'accueil.
- Responsable de l'événement.
- Contenu informatif.

Exemple de structure métier :
```json
{
  "id": 125,
  "competitionSections": ["F3B", "F3G"]
}
```
*Note : Cet exemple illustre le modèle métier, pas le format définitif de l'API.*

Informations complémentaires recommandées :
- Titre.
- Niveau : national ou international.
- Langue du contenu.
- Lieu spécifique, si différent du club.
- Statut sportif : prévu, annulé, éventuellement terminé.
- URL de l'événement source.

## 3. Provenance et identifiants

Les champs suivants, identifiés dans la configuration Craft, sont utilisés pour assurer la provenance :

| Champ Craft | Handle | Rôle |
|---|---|---|
| Source Section | `sourceSection` | Identifiant du site sportif à l'origine de la soumission |
| Source Event ID | `sourceEventID` | Identifiant de l'entrée sur le site source |
| Source Updated At | `sourceUpdatedAt` | Date de dernière modification sur le site source |

L'identification logique d'un événement synchronisé repose sur la combinaison `sourceSection` + `sourceEventID`. Aucun identifiant supplémentaire n'est nécessaire.

Pour les événements créés directement dans Belairmodels, ces champs de provenance restent vides.

## 4. Sections de compétition et niveau de compétition

Deux notions distinctes :
- `fieldCompetitionSections` (handle Craft) : Propriété métier `competitionSections` (sections de compétition concernées).
- `fieldCompetitionLevel` (handle Craft) : Propriété métier `competitionLevel` (national ou international).

**VALIDÉ :** le calendrier central proposera un filtre par section de compétition et un filtre national / international.

## 5. Relation avec les clubs

L'événement doit référencer un club central via son identifiant (`clubId`). Les données de contact et de localisation sont détenues par Belairmodels.

Le site sportif ne doit pas envoyer une fiche club libre comme nouvelle source de vérité.

## 6. Cycle de vie et publication

Les états de synchronisation doivent être distincts des états éditoriaux.

Exemples à affiner :
- Synchronisation : à transmettre, transmis, erreur.
- Publication : en attente, publié, refusé, retiré.

Une transmission réussie ne signifie pas que l'événement est publié.

## 7. Historique et versions

**PROPOSITION :**
- Conserver la date de dernière modification source.
- Détecter les différences entre la version reçue et la version publiée.
- Conserver l'historique des modifications et décisions.
- Ne pas supprimer physiquement un événement déjà publié.

## 8. Questions ouvertes

- Faut-il conserver un instantané des coordonnées du club au moment de l'événement ?
- Quels champs sont obligatoires pour soumettre un événement ?
- Quels changements peuvent être approuvés directement par l'éditeur ?
- Comment représenter les événements terminés et les événements annulés ?
- Quel niveau de détail multilingue est requis pour les événements ?
