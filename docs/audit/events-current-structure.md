# Audit détaillé de la structure Events

La structure des événements (`Events`) est l'élément central pour l'évolution Sport / Compétition.

## 1. Section et Handle
- **Section** : Events
- **Handle** : `events`
- **Type** : Channel
- **Source** : `config/project/sections/events--856c80b7-55b7-4bd7-9a08-a56683ac671d.yaml`

## 2. Entry Types associés
- **Handle** : `event`
- **Nom** : Event
- **Source** : `config/project/entryTypes/event--60630305-cd41-4fc1-b55d-1ee25d4cfa2a.yaml`

## 3. Champs de l'Entry Type `event`

| Onglet | Champ | Handle | Type | Fonction constatée |
| :--- | :--- | :--- | :--- | :--- |
| **Setup** | Date range | `fielddaterange` | Date Range | Définit les dates de début et fin de l'événement. |
| **Setup** | Locations | `fieldlocations` | Matrix | Liste des lieux (Nom, Adresse, Lat, Long). |
| **Setup** | Club | `fieldClub` | Entries | Liaison vers l'entrée du Club organisateur (unique). |
| **Setup** | Competition sections | `fieldCompetitionSections` | Entries | Liaison vers les sections de compétition (multiple). |
| **Setup** | Competition level | `fieldCompetitionLevel` | Button Group | Niveau de la compétition (National/International). |
| **Setup** | Source Event ID | `sourceEventID` | Plain Text | Identifiant de l'événement sur le site sportif source. |
| **Setup** | Source Section | `sourceSection` | Plain Text | Identification de la section sportive source. |
| **Setup** | Source Updated At | `sourceUpdatedAt` | Date | Date de dernière modification sur le site source. |
| **Setup** | Event Contact Name | `eventContactName` | Plain Text | Nom du responsable de l'événement. |
| **Setup** | Event Contact Email | `eventContactEmail` | Plain Text | Email du responsable de l'événement. |
| **Setup** | Event Contact Phone | `eventContactPhone` | Plain Text | Téléphone du responsable de l'événement. |
| **Content** | Blocks | `filedContentBlockEvent`| Matrix | Blocs de mise en page (Texte, Images, Cartes, etc.). |
| **SEO** | Seo | `fieldseo` | SEO Field | Méta-données de référencement. |

## 4. Analyse des données temporelles
- **Champ de date** : `fielddaterange`.
- **Nature** : Utilise le plugin `date-range`. Permet de saisir une date de début et une date de fin.
- **Paramètres** : Non configuré pour des heures précises par défaut (selon type standard).

## 5. Analyse de la localisation
- **Champ de localisation** : Matrix `fieldlocations`.
- **Structure** : Chaque bloc `location` contient :
    - `heading` : Nom du lieu (ex: "Terrain A").
    - `address` : Adresse textuelle complète.
    - `latitude` : Valeur textuelle.
    - `longitude` : Valeur textuelle.
- **Observation** : Pas de lien direct vers une catégorie de villes ou de pays. Les coordonnées sont de simples champs texte.

## 6. Analyse des catégories et sections de compétition
- **Sections de compétition concernées** : Géré via la propriété métier `competitionSections` (champ Craft `fieldCompetitionSections` lié à la section `Competition sections`).
- **Champ de niveau** : `fieldCompetitionLevel` (Boutons : National / International).
- **Observation** : La section `Competition sections` sert de référentiel central pour les sections de compétition. La relation multiple permet d'associer un événement à plusieurs sections de compétition simultanément via la propriété `competitionSections`.

## 7. Relations avec d'autres structures
- **Vers des clubs** : Champ de relation `fieldClub` pointant vers la section `Clubs` (Handle : `clubs`). Limité à 1 relation.
- **Vers des sections de compétition** : Champ de relation `fieldCompetitionSections` (propriété métier `competitionSections`) pointant vers la section `Competition sections` (Handle : `competitionSections`). Pas de limite du nombre de relations. Cela permet d'associer un événement à plusieurs sections de compétition (ex: F3B et F3G). Cette relation représente les sections de compétition concernées par l'événement, et non sa provenance.
- **Vers des équipes** : **Aucune relation.**
- **Vers des documents** : Possible via le bloc Matrix `Section downloads`, mais pas de champ dédié au niveau de l'entrée Event elle-même.

## 8. Paramètres de publication et propagation
- **Propagation** : Les événements sont propagés sur les 4 sites (`all`).
- **Statut** : Les champs sont traduisibles par site (`translationMethod: site`).

## 9. Conclusion technique (Events)
La structure `Events` a été récemment enrichie pour intégrer des dimensions sportives :
- Elle gère bien les dates et les lieux multiples.
- Elle possède désormais des relations vers les `Clubs` et les `Competition sections`.
- Elle permet de qualifier le niveau de compétition (National/International).
- Elle conserve sa flexibilité éditoriale via les blocs Matrix.
