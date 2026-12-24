# Analyse d'écart (Gap Analysis)

Ce document compare la structure Craft CMS actuellement existante avec les besoins cibles identifiés pour l'évolution Belairmodels Sport.

## 1. Structure des Événements (Events)

| Besoin fonctionnel | Structure existante concernée | État | Référence configuration |
| :--- | :--- | :--- | :--- |
| Date de début / fin | `fielddaterange` | **Couvert** | `fielddaterange--ae3a65c6...yaml` |
| Sections de compétition (F3B, etc.) | Propriété `competitionSections` (`fieldCompetitionSections`) | **Couvert** (Relation multiple) | `fieldCompetitionSections--d7aac674...yaml` |
| Niveau (National/Inter) | `fieldCompetitionLevel` | **Couvert** | `fieldCompetitionLevel--aad5b8b1...yaml` |
| Club organisateur | `fieldClub` | **Couvert** (Relation unique) | `fieldClub--d36e66c2...yaml` |
| Lieu (Localisation) | `fieldlocations` (Matrix) | **Partiellement couvert** | `fieldlocations--843c5d43...yaml` |
| Responsable Event | `eventContactName`, `eventContactEmail`, `eventContactPhone` | **Couvert** | `entryTypes/event--60630305...yaml` |
| Identifiants sources | `sourceEventID`, `sourceSection`, `sourceUpdatedAt` | **Couvert** (Mécanisme API à venir) | `entryTypes/event--60630305...yaml` |

**Analyse :** La section `Events` a été enrichie avec les dimensions essentielles du projet Sport. Les structures techniques existent, mais le mécanisme de synchronisation automatique et l'API de réception ne sont pas encore implémentés.

## 2. Référentiel des Clubs
| Besoin fonctionnel | Structure existante concernée | État | Référence configuration |
| :--- | :--- | :--- | :--- |
| Fiche Club | Section `Clubs` | **Couvert** | `sections/clubs--92d70529...yaml` |
| Localisation Club | Bloc `location` dans Matrix | **Indéterminé** | `location--2936e7bd...yaml` |
| Relation Event -> Club | Champ `fieldClub` dans `Event` | **Couvert** | `fieldClub--d36e66c2...yaml` |

**Analyse :** La section "Clubs" a été créée sous forme de Channel et constitue le référentiel central. La relation entre les événements et les clubs est établie techniquement. L'API permettant aux sites sportifs de consulter ce référentiel reste à implémenter.

## 3. Sections de compétition

| Besoin fonctionnel | Structure existante concernée | État | Référence configuration |
| :--- | :--- | :--- | :--- |
| Référentiel des sections de compétition | Section `Competition sections` | **Couvert** | `sections/competitionSections...yaml` |
| Relation Event / sections de compétition | Propriété `competitionSections` (`fieldCompetitionSections`) | **Couvert** (Relation multiple) | `fieldCompetitionSections--d7aac674...yaml` |
| Filtre du calendrier | Logique de filtrage front-end | **À implémenter** | - |

**Analyse :** La section `Competition sections` existe et constitue le référentiel central des sections de compétition. Le champ `fieldCompetitionSections` assure la relation multiple (propriété `competitionSections`) depuis l'Entry Type `Event`. La logique de filtrage au niveau du calendrier central (affichage) reste à implémenter ou à vérifier.

## 4. Résultats et Documents

| Besoin fonctionnel | Structure existante concernée | État | Référence configuration |
| :--- | :--- | :--- | :--- |
| Saisie de résultats | Aucun champ | **Non couvert** | - |
| Documents sportifs | `Section downloads` (Matrix) | **Partiellement couvert** | `entryTypes/sectionsubscribe...` |

**Analyse :** La gestion des documents est purement éditoriale (ajout de fichiers dans un bloc Matrix). Il n'y a pas de structure de "Résultats" de compétition.

## Synthèse des informations à vérifier

1. **Localisation** : Vérifier si les coordonnées (Lat/Long) saisies manuellement dans les blocs `location` suffisent pour le futur modèle ou si un type de champ "Google Maps" ou "Address" plus robuste est nécessaire.
2. **Synchronisation** : Les champs Craft nécessaires à la provenance (`sourceEventID`, `sourceSection`, `sourceUpdatedAt`) ont été ajoutés à l'Entry Type `event`. L'API de réception et le mécanisme de synchronisation automatique restent à développer.
3. **Sites Sportifs** : La configuration actuelle ne prévoit pas de "Sites" spécifiques par section de compétition au sein de l'instance centrale (les 4 sites actuels sont linguistiques).
