# Référentiel — Sections de compétition

## 1. Objectif

Disposer d'un référentiel cohérent des sections de compétition utilisées dans les événements et les filtres du calendrier central.

Exemples connus :
- F3A
- F3B
- F9U

Cette liste est illustrative et non exhaustive.

## 2. Principes

- **Référentiel central :** Les sections de compétition sont des entrées de la section `Competition sections` (handle : `competitionSections`).
- **Sections de compétition concernées :** Un événement peut être associé à une ou plusieurs sections de compétition via la propriété `competitionSections` (champ Craft `fieldCompetitionSections`). Exemple : une compétition peut regrouper F3B et F3G.
- **Indépendance du niveau :** Le niveau de compétition (National / International) est géré par le champ `fieldCompetitionLevel` et reste une information distincte de la section de compétition.
- **Filtres :** Le calendrier central doit pouvoir filtrer par section de compétition en utilisant cette relation.
- Chaque site sportif doit être associé à une section de compétition identifiée.
- Utiliser des handles stables et non du texte libre.
- Prévoir un libellé adapté aux langues du site central.

## 3. À définir

- Gestion des sections de compétition multi-classes ou sous-catégories.
