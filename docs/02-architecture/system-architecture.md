# Architecture générale

## 1. Vue d'ensemble

L'écosystème comprend :

1. **Belairmodels** — site central Craft CMS 5, actuellement en FR / NL / EN / DE.
2. **Sites sportifs** — instances Craft CMS autonomes, une par section de compétition.
3. **API fédérale** — interface sécurisée de transmission des événements et de consultation des données centrales.
4. **Répertoire des clubs** — données de référence détenues par Belairmodels.

## 2. Flux principal

1. Le responsable sportif crée un événement sur le site de sa section de compétition.
2. Il soumet explicitement cet événement à Belairmodels.
3. Le site sportif transmet les données à l'API fédérale.
4. Belairmodels valide la provenance et les données reçues.
5. Un événement correspondant est créé ou mis à jour dans le système central.
6. L'événement attend une décision éditoriale.
7. Après validation, il apparaît dans le calendrier central.

## 3. Autonomie des sites

Les sites sportifs sont autonomes pour :
- leurs pages de contenu ;
- leurs actualités ;
- leurs événements et leur préparation ;
- leur identité visuelle ;
- le choix de leurs langues.

La synchronisation fédérale ne doit pas imposer de partager les templates ou les contenus éditoriaux.

## 4. Architecture technique — propositions à confirmer

- Plugin commun côté sites sportifs pour le client API et la logique de soumission.
- API ou plugin dédié côté Belairmodels pour la réception et la modération.
- File d'attente / mécanisme Outbox pour fiabiliser les transmissions.
- Credentials techniques distincts par site sportif.
- Configuration de chaque instance avec un identifiant de section stable.

## 5. À vérifier pendant l'audit

- Organisation réelle des sections et entry types dans Belairmodels.
- Structure existante de la section Events.
- Champs et relations déjà disponibles.
- Gestion actuelle des catégories / sections de compétition.
- Plugins et mécanismes API déjà installés.
- Version exacte de Craft CMS et contraintes d'hébergement.
