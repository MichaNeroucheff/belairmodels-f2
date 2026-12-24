# Inventaire détaillé des sections et Entry Types

Ce document présente l'inventaire des sections déclarées dans Craft CMS et les types d'entrées associés.

## Sections

| Nom | Handle | Type | Fichier Source |
| :--- | :--- | :--- | :--- |
| Homepage | `homepage` | Single | `homepage--70471e26...yaml` |
| About | `about` | Structure | `about--86968209...yaml` |
| News | `news` | Channel | `news--9803f03b...yaml` |
| Events | `events` | Channel | `events--856c80b7...yaml` |
| Clubs | `clubs` | Channel | `clubs--92d70529...yaml` |
| Competition sections | `competitionSections` | Channel | `competitionSections--682ce70d...yaml` |
| GLOBAL - Website settings | `globalwebsiteSettings` | Single | `globalwebsitesettings--30643457...yaml` |
| GLOBAL - Header navigation | `globalheaderNavigation` | Single | `globalheadernavigation--74699b07...yaml` |
| GLOBAL - Footer setup | `globalfooterSetup` | Single | `globalfootersetup--c5cfd9ed...yaml` |

## Détails par Section

### 1. Events
- **Handle** : `events`
- **Type** : Channel
- **Sites associés** : Tous (EN, FR, NL, DE)
- **Format d'URL** : `events/{slug}` (Site EN)
- **Entry Types** : `Event`
- **Paramètres particuliers** : Max Levels null (pas de hiérarchie).

### 2. News
- **Handle** : `news`
- **Type** : Channel
- **Sites associés** : Tous
- **Format d'URL** : `news/{slug}`
- **Entry Types** : `News`

### 3. About
- **Handle** : `about`
- **Type** : Structure
- **Sites associés** : Tous
- **Format d'URL** : `about/{slug}`
- **Entry Types** : `About`
- **Niveaux max** : Non limité.

### 4. Clubs
- **Handle** : `clubs`
- **Type** : Channel
- **Sites associés** : Tous
- **Format d'URL** : `clubs/{slug}`
- **Entry Types** : `Clubs` (UID `9e064254-627c-4919-9370-dda76e7ebf29`)

### 5. Competition sections
- **Handle** : `competitionSections`
- **Type** : Channel
- **Sites associés** : Tous
- **Format d'URL** : `competition-sections/{slug}`
- **Entry Types** : `Competition section` (UID `691f424f-ee1c-4fe9-9f66-c7d5155bcc1c`)

---

## Entry Types

### Type d'entrée : Event
- **Handle** : `event`
- **Section** : Events
- **Champs principaux** :
    - `fielddaterange` (Date range)
    - `fieldlocations` (Matrix - Locations)
    - `fieldClub` (Entries - Club)
    - `fieldCompetitionSections` (Entries - Competition sections)
    - `fieldCompetitionLevel` (Button Group - Competition level)
    - `sourceEventID` (Plain Text - Source Event ID)
    - `sourceSection` (Plain Text - Source Section)
    - `sourceUpdatedAt` (Date - Source Updated At)
    - `eventContactName` (Plain Text - Event Contact Name)
    - `eventContactEmail` (Plain Text - Event Contact Email)
    - `eventContactPhone` (Plain Text - Event Contact Phone)
    - `filedContentBlockEvent` (Matrix - Content Blocks)
    - `fieldseo` (Seo)
- **Fichier source** : `config/project/entryTypes/event--60630305-cd41-4fc1-b55d-1ee25d4cfa2a.yaml`

### Type d'entrée : News
- **Handle** : `news`
- **Section** : News
- **Champs principaux** :
    - `fieldthumbnail` (Assets)
    - `filedContentBlockNews` (Matrix)
- **Fichier source** : `config/project/entryTypes/news--a31de66a-7b96-47c5-879f-e83c18f8f01e.yaml`

### Type d'entrée : Location (Matrix Block)
- **Handle** : `location`
- **Source** : Utilisé par le champ Matrix `fieldlocations`.
- **Champs** :
    - `heading` (Plain Text)
    - `address` (Plain Text)
    - `latitude` (Plain Text)
    - `longitude` (Plain Text)
- **Fichier source** : `config/project/entryTypes/location--2936e7bd-5cb8-4af2-aefd-58db54e9464d.yaml`
