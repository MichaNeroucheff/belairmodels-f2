# État réel des structures liées au sport et à la compétition

Ce document identifie les éléments de configuration Craft CMS 5 existants relatifs au domaine du Sport et de la Compétition.

## 1. Clubs
- **Existence** : **Réelle.**
- **Section** : `Clubs` (Handle : `clubs`)
- **Type** : Channel
- **Analyse** : Une section dédiée aux Clubs a été créée pour centraliser les informations des associations sportives. Elle constitue le référentiel central des clubs pour Belairmodels. Les sites sportifs externes consulteront ce référentiel.

## 2. Sections de compétition
- **Existence** : **Réelle.**
- **Section** : `Competition sections` (Handle : `competitionSections`)
- **Type** : Channel
- **Analyse** : Permet de définir les différentes sections de compétition (ex: F3B, etc.). Un événement peut être associé à plusieurs de ces sections.

## 3. Compétitions et Événements sportifs
- **Existence** : **Réelle (partielle).**
- **Analyse** : La section `Events` a été enrichie de relations vers les `Clubs` et les `Competition sections`, ainsi qu'un champ `Competition level`. La structure supporte désormais les données de base d'un événement sportif.

## 4. Référentiel des sections de compétition
- **Existence** : Gérée via la section `Competition sections`.

## 5. Résultats
- **Existence** : `Non déterminable à partir de la configuration disponible.`
- **Analyse** : Aucun champ de saisie de scores, de classements ou de tableaux de résultats n'est encore configuré. Le mécanisme de synchronisation des résultats n'est pas encore implémenté.

## 6. Documents
- **Existence** : **Partielle.**
- **Détails** : Il existe un champ Matrix Block nommé `Section downloads` (Handle : `sectiondownloads`) qui permet d'associer des fichiers. Cependant, il s'agit d'un bloc de contenu général et non d'une gestion de documents sportifs structurée. Les documents officiels liés aux compétitions (règlements, PDF de résultats) ne sont pas encore gérés par une structure dédiée.

## 7. Équipes
- **Existence** : `Non déterminable à partir de la configuration disponible.`
- **Analyse** : Aucune structure "Teams" ou "Players" n'est encore déclarée.

## 8. Actualités (News)
- **Existence** : **Réelle.**
- **Handle** : `news`
- **Analyse** : Une section de type Channel existe pour les actualités. Elle est générique et n'est pas spécifiquement typée pour le sport.

## Synthèse
L'architecture de Belairmodels a commencé son évolution vers le domaine du Sport : les piliers centraux (Clubs, Sections de compétition et qualification des Événements) sont désormais présents techniquement dans la configuration Craft CMS.
