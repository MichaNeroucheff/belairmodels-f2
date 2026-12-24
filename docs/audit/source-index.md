# Inventaire des fichiers de configuration source

Ce document indexe les fichiers de configuration de Craft CMS 5 examinés pour cet audit.

## Configuration globale
- `config/project/project.yaml` : Paramètres système, plugins, volumes et métadonnées.

## Sites et Langues
- `config/project/sites/` :
    - `belairmodelsen--23d0e6ea-116b-4783-b981-f816d8b3f890.yaml` (Primary)
    - `belairmodelsfr--0a85cf4a-be35-421f-b671-ddf803786cb0.yaml`
    - `belairmodelsnl--c8811d54-6021-458d-b787-7796ce211ee9.yaml`
    - `belairmodelsde--efd051bb-4ab9-4033-8e22-9352cfd18221.yaml`

## Sections
- `config/project/sections/` :
    - `clubs--92d70529-0804-40cf-9f68-20c8efc48577.yaml` : Section Clubs.
    - `competitionSections--682ce70d-3dd9-4aa3-bcfb-d45eca119c1a.yaml` : Section Competition sections.
    - `homepage--70471e26-8bf3-4dee-9b3c-b0112aef696e.yaml`
    - `about--86968209-35e7-477b-b49c-ae3be5d8d0a2.yaml`
    - `news--9803f03b-e86b-470e-be15-758cd1fe15dd.yaml`
    - `events--856c80b7-55b7-4bd7-9a08-a56683ac671d.yaml`
    - `globalheadernavigation--74699b07-c7cf-42a6-bc31-21ba77dbf965.yaml`
    - `globalwebsitesettings--30643457-a93e-4bfb-bff1-dfda07e08b16.yaml`
    - `globalfootersetup--c5cfd9ed-4263-4487-9a99-6104f2717b80.yaml`

## Entry Types (Sélection pertinente)
- `config/project/entryTypes/` :
    - `event--60630305-cd41-4fc1-b55d-1ee25d4cfa2a.yaml` (Section Events, inclut la configuration des nouveaux Custom Fields)
    - `location--2936e7bd-5cb8-4af2-aefd-58db54e9464d.yaml` (Bloc Matrix Locations)
    - `sectionsubscribe--36a56c55-0b57-4417-a98e-a8713c223cb3.yaml` (Bloc Matrix Content)

## Champs (Sélection pertinente)
- `config/project/fields/` :
    - `fielddaterange--ae3a65c6-09d7-4634-b322-ae35ccc0ccb3.yaml` (Type Date Range)
    - `fieldlocations--843c5d43-9959-4cce-bee1-2470b998d02f.yaml` (Type Matrix)
    - `filedContentBlockEvent--b7290c27-e0c4-4fb3-b068-323f7b60f98d.yaml` (Type Matrix)
    - `fieldlink--723c72b2-12a3-4a8d-aa30-b0e65efeb05e.yaml` (Type Link)
    - `fieldimages--61598387-9ba4-4bec-864c-539fe0433f1e.yaml` (Type Assets)
    - `fieldClub--d36e66c2-6727-42c6-841c-73863da1d366.yaml` (Type Entries)
    - `fieldCompetitionSections--d7aac674-1b3c-48f9-92d4-5380c79b38c3.yaml` (Type Entries)
    - `fieldCompetitionLevel--aad5b8b1-04a2-4fd8-a040-e8b8470aa99a.yaml` (Type ButtonGroup)
    - `fieldPlainText--2e20e35c-1c65-48d3-aa0c-0af9a4286c4d.yaml` (Base pour Custom Fields texte)
    - `fieldDateTime--7049e907-2edf-492c-beaa-c445a1bc0c3d.yaml` (Base pour Custom Field date)

## Volumes
- Défini dans `config/project/project.yaml` sous la clé `fs` et `volumes` (non listé en fichier séparé).
