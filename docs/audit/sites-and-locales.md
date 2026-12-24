# Sites, langues et paramètres multilingues

Ce document détaille la configuration multilingue de Belairmodels.

## Sites déclarés

Le projet Craft CMS 5 est configuré avec 4 sites distincts, tous rattachés au groupe de sites par défaut `belairmodels`.

### 1. Belairmodels EN (Primary)
- **Handle** : `belairmodelsEn`
- **Nom** : Belairmodels EN
- **Langue** : English (United States) (`en-US`)
- **URL** : `$DEFAULT_SITE_URL` (généralement racine)
- **Fichier source** : `config/project/sites/belairmodelsen--23d0e6ea-116b-4783-b981-f816d8b3f890.yaml`

### 2. Belairmodels FR
- **Handle** : `belairmodelsFr`
- **Nom** : Belairmodels FR
- **Langue** : French (Belgium) (`fr-BE`)
- **URL** : `$DEFAULT_SITE_URL/fr`
- **Fichier source** : `config/project/sites/belairmodelsfr--0a85cf4a-be35-421f-b671-ddf803786cb0.yaml`

### 3. Belairmodels NL
- **Handle** : `belairmodelsNl`
- **Nom** : Belairmodels NL
- **Langue** : Dutch (Belgium) (`nl-BE`)
- **URL** : `$DEFAULT_SITE_URL/nl`
- **Fichier source** : `config/project/sites/belairmodelsnl--c8811d54-6021-458d-b787-7796ce211ee9.yaml`

### 4. Belairmodels DE
- **Handle** : `belairmodelsDe`
- **Nom** : Belairmodels DE
- **Langue** : German (Belgium) (`de-BE`)
- **URL** : `$DEFAULT_SITE_URL/de`
- **Fichier source** : `config/project/sites/belairmodelsde--efd051bb-4ab9-4033-8e22-9352cfd18221.yaml`

## Paramètres de propagation et multilinguisme

- **Propagation** : Les entrées sont généralement configurées pour se propager à tous les sites (méthode `all`), mais la traduction effective dépend de la configuration individuelle de chaque champ.
- **Relations entre sites** : Tous les sites partagent le même groupe `belairmodels` (UID `4aae2439-c4b3-4bcc-8b38-4d214243ce87`).
- **Gestion des slugs** : La configuration des Entry Types suggère une traduction des slugs par site (`site`).
