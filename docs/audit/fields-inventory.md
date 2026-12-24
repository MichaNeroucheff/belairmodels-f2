# Inventaire des champs et de leurs configurations

Ce document recense les champs configurés et utilisés dans Belairmodels.

## Liste des champs principaux

| Nom | Handle | Type | Description / Configuration |
| :--- | :--- | :--- | :--- |
| Date range | `fielddaterange` | `date-range\fields\DateRangeField` | Gère des périodes de dates (début/fin). |
| Locations | `fieldlocations` | `craft\fields\Matrix` | Bloc d'emplacements (Type `location`). |
| Content Block Event | `filedContentBlockEvent` | `craft\fields\Matrix` | Blocs de contenu modulaires pour Events. |
| Seo | `fieldseo` | `ether\seo\fields\SeoField` | Paramètres SEO (via plugin SEO). |
| Image | `fieldimage` | `craft\fields\Assets` | Image unique (Volume S3). |
| Images | `fieldimages` | `craft\fields\Assets` | Galerie d'images. |
| Button | `fieldbutton` | `craft\fields\Link` | Bouton d'action / Lien. |
| Body | `fieldbody` | `craft\fields\CkEditor` | Éditeur de texte riche. |
| Latitude | `fieldlatitude` | `craft\fields\PlainText` | Coordonnée (Simple texte). |
| Longitude | `fieldlongitude` | `craft\fields\PlainText` | Coordonnée (Simple texte). |
| Club | `fieldClub` | `craft\fields\Entries` | Relation vers la section `Clubs`. |
| Competition sections | `fieldCompetitionSections` | `craft\fields\Entries` | Relation vers la section `Competition sections` (propriété métier `competitionSections`). |
| Competition level | `fieldCompetitionLevel` | `craft\fields\ButtonGroup` | Niveau de compétition (National/International). |

## Champs spécifiques à l'Entry Type Event (Custom Fields)
Ces champs sont des instances de champs génériques configurées spécifiquement dans le layout de l'Entry Type `Event`.

| Nom affiché | Handle | Type Craft (sous-jacent) | UID de l'instance |
| :--- | :--- | :--- | :--- |
| Source Event ID | `sourceEventID` | `craft\fields\PlainText` | `65ef3765-28a9-434e-a6a2-bf5337313db9` |
| Source Section | `sourceSection` | `craft\fields\PlainText` | `eeaced20-6d6b-4103-96d1-633f591ab23f` |
| Source Updated At | `sourceUpdatedAt` | `craft\fields\Date` | `1a674e1a-58af-472e-9bf8-1e9ec94079e2` |
| Event Contact Name | `eventContactName` | `craft\fields\PlainText` | `a6d7e671-92f3-4ef0-aa49-e12961813afd` |
| Event Contact Email | `eventContactEmail` | `craft\fields\PlainText` | `a61c92a4-38ce-4db7-8067-a3f603b44c7b` |
| Event Contact Phone | `eventContactPhone` | `craft\fields\PlainText` | `366de434-6ba7-49a4-a467-95f00b7b058a` |
| Club | `fieldClub` | `craft\fields\Entries` | `d36e66c2-6727-42c6-841c-73863da1d366` |
| Competition sections | `fieldCompetitionSections` | `craft\fields\Entries` | `d7aac674-1b3c-48f9-92d4-5380c79b38c3` |
| Competition level | `fieldCompetitionLevel` | `craft\fields\ButtonGroup` | `aad5b8b1-04a2-4fd8-a040-e8b8470aa99a` |

*Note : Les champs de type `PlainText` utilisés ici pointent vers la définition globale `fieldPlainText` (UID `2e20e35...`). Le champ `Date` pointe vers `fieldDateTime` (UID `7049e90...`).*

## Détails Techniques Matrix

### 1. `fieldlocations` (Handle : `fieldlocations`)
- **Types de blocs autorisés** : `location`
- **Configuration** : `all` propagation, traduction par site.
- **Entry Type associé** : `location` (UID `2936e7bd...`) contenant `heading`, `address`, `latitude`, `longitude`.

### 2. `filedContentBlockEvent` (Handle : `filedContentBlockEvent`)
- **Types de blocs autorisés** (Sélection) :
    - `Section page title` (`sectionpagetitle`)
    - `Section simple text` (`sectionsimpletext`)
    - `Section text with images` (`sectiontextwithimages`)
    - `Section map` (`sectionmap`)
    - `Section portfolio` (`sectionportfolio`)
    - `Section form` (`sectionform`)
    - `Section subscribe` (`sectionsubscribe`)
    - `Section parallax` (`sectionparallax`)
- **Utilisation** : Utilisé exclusivement dans l'Entry Type `event` pour construire la page.

## Détails Techniques Assets

### 1. `fieldimages` / `fieldimage`
- **Volume** : `General S3` (UID `3c27b985...`)
- **Restrictions** : Uniquement images (jpg, png, etc.).
- **Localisation** : Racine du volume général.

## Relations de champs

- **Relations Assets** : Les champs d'images pointent vers le système de fichiers S3.
- **Relations Matrix** : Les champs Matrix encapsulent des types d'entrées spécifiques (`Location`, `Section*`).
- **Lien Relationnel** : Le champ de type `Link` (`fieldlink`) peut pointer vers d'autres entrées Craft ou des URL externes.
