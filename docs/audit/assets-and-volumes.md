# Volumes, stockage et configuration des assets

Ce document détaille la configuration des volumes de stockage pour les médias de Belairmodels.

## Volumes déclarés

Un seul volume de stockage externe est configuré pour l'ensemble du projet.

### 1. General S3
- **Handle** : `generalS3`
- **Nom** : General S3
- **Type de stockage** : DigitalOcean Spaces (via plugin `vaersaagod/dospaces`)
- **Configuration** :
    - **Bucket** : `$DO_SPACES_BUCKET`
    - **Endpoint** : `$DO_SPACES_ENDPOINT`
    - **Région** : `$DO_SPACES_REGION`
    - **Sous-dossier** : `general`
    - **URL publique** : `$DO_SPACES_URL`
- **Fichier source** : `config/project/project.yaml` (section `fs`)

## Champs utilisant ce volume

Les champs suivants pointent vers ce volume pour le stockage des fichiers :
- `fieldimage` (Image unique)
- `fieldimages` (Galerie d'images)
- `fieldthumbnail` (Vignette News/Portfolio)
- `favicodefault` (Favicon)

## Paramètres de traitement des images

- **Transformations** : Craft CMS 5 gère les transformations d'images via sa configuration native. Les informations spécifiques sur les noms de transformations ne sont pas extraites de fichiers YAML séparés car elles sont souvent définies dans les templates ou via des "Image Transforms" nommés dans `project.yaml`.
- **Analyse** : `Non déterminable à partir des fichiers YAML de configuration individuels.` (Les transformations nommées ne sont pas listées explicitement dans les fichiers examinés).

## Sécurité et accès

- Les accès sont gérés par des variables d'environnement (`$DO_SPACES_PUBLIC_KEY`, `$DO_SPACES_SECRET_KEY`) pour éviter l'exposition de secrets dans la configuration versionnée.
