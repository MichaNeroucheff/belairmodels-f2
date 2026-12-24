# Vue d'ensemble de la structure réelle

Ce document présente une synthèse de l'architecture actuelle de Belairmodels sous Craft CMS 5, établie lors de l'audit de novembre 2026.

## Architecture Générale

Belairmodels est actuellement conçu comme un site vitrine multilingue modulaire. L'accent est mis sur la flexibilité du contenu éditorial grâce à l'utilisation massive de champs Matrix, au détriment d'une structuration de données métier rigide.

### Points clés
- **Multilinguisme** : 4 sites gérés (EN, FR, NL, DE).
- **Modulairité** : Utilisation de Matrix pour construire les pages par "blocs de sections".
- **Stockage** : Déporté sur DigitalOcean Spaces (S3).
- **Gestion des dates** : Via le plugin `date-range`, principalement dans la section Events.

## État des Sections

| Section | Type | Rôle |
| :--- | :--- | :--- |
| **Homepage** | Single | Page d'accueil unique. |
| **About** | Structure | Pages institutionnelles hiérarchisées. |
| **News** | Channel | Flux d'actualités génériques. |
| **Events** | Channel | Calendrier d'événements informatifs. |
| **Globals** | Singles | Paramètres de site, navigation et footer. |

## Constat sur la structure Sport

L'audit révèle que **le projet a commencé son évolution vers le domaine du Sport**.

- Gestion des **Clubs** active (Section `Clubs`).
- Gestion des **Sections de compétition** active (Section `Competition sections`).
- La section `Events` a été enrichie pour lier ces entités.

Cependant, certaines structures métier avancées manquent encore :
- Pas de gestion directe de résultats ou de classements.
- Pas de gestion d'équipes ou de membres.

## Stack Technologique Craft
- **Version** : Craft CMS 5.x.
- **Plugins critiques** :
    - `CKEditor` : Pour les contenus riches.
    - `Date Range` : Pour les périodes d'événements.
    - `SEO` : Pour le référencement.
    - `Link` : Pour la gestion avancée des liens.
    - `DoSpaces` : Pour le stockage S3.
    - `Freeform` : Pour les formulaires (contact, etc.).
