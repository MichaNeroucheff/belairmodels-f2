# Catégories, groupes et relations réellement déclarées

Ce document inventorie les structures de classement et les liens configurés entre les entités.

## Catégories et Groupes de Catégories

- **Inventaire** : `Non déterminable à partir de la configuration disponible.`
- **Analyse** : Aucun répertoire `config/project/categoryGroups/` n'est présent. Le fichier `project.yaml` ne contient pas de définitions de groupes de catégories actives.
- **Conclusion** : Il n'y a pas de système de catégories configuré dans l'instance actuelle de Belairmodels.

## Groupes de champs (Field Groups)

Les champs sont organisés dans les groupes suivants dans l'interface Craft, identifiables par les UID dans `project.yaml` :

- **General** : Regroupe la majorité des champs éditoriaux (`Heading`, `Body`, `Image`, `Link`, etc.).
- **SEO** : Contient les champs liés au plugin SEO.
- **Events** : Contient les champs spécifiques aux événements (`Date range`, `Locations`, `Content Block Event`).

## Relations configurées

Seules les relations techniques suivantes sont explicitement déclarées dans la configuration :

### 1. Relations Assets (Fichiers)
- **Type** : `craft\fields\Assets`
- **Handles** : `fieldimage`, `fieldimages`, `fieldthumbnail`.
- **Source** : Volume `General S3`.
- **Cibles autorisées** : Fichiers de type image.

### 2. Relations Matrix (Entités internes)
- **Type** : `craft\fields\Matrix`
- **Handles** : `fieldlocations`, `filedContentBlockEvent`, `filedContentBlockNews`.
- **Fonctionnement** : Ces champs créent une relation de parenté entre l'entrée principale (ex: Event) et des blocs de données (`Location`, `Section*`).

### 3. Relations Entries (Entrées)
- **Champ Club** (`fieldClub`) :
    - **Type** : `craft\fields\Entries`
    - **Handle** : `fieldClub`
    - **Source autorisée** : Section `Clubs` (UID `92d70529-0804-40cf-9f68-20c8efc48577`).
    - **Limite de sélection** : 1 entrée.
    - **Vue** : Liste (`list`).
- **Champ Competition sections** (`fieldCompetitionSections`) :
    - **Type** : `craft\fields\Entries`
    - **Handle** : `fieldCompetitionSections`
    - **Source autorisée** : Section `Competition sections` (UID `682ce70d-3dd9-4aa3-bcfb-d45eca119c1a`).
    - **Limite de sélection** : Aucune (plusieurs sections possibles).
    - **Vue** : Liste (`list`).

### 4. Relations de type Lien
- **Type** : `craft\fields\Link`
- **Handle** : `fieldlink`
- **Cibles autorisées** :
    - Entrées Craft (toutes sections).
    - Assets (fichiers).
    - URL externes.
- **Cardinalité** : 1 (Lien unique).

### 5. Relations inexistantes (Points d'attention)
- **Aucune relation vers des Catégories.**
- **Aucune relation vers des Utilisateurs** (en dehors de l'auteur natif).
- **Aucune relation vers des Équipes** (non encore structurées).
