# Modèle de données — Clubs

## 1. Propriété

**VALIDÉ :** Belairmodels est l'unique propriétaire éditorial du répertoire des clubs.

Les sites sportifs peuvent consulter et sélectionner un club, mais ne peuvent pas créer ou modifier les fiches clubs.

## 2. Informations envisagées

- Nom officiel du club.
- Code / identifiant court, si applicable.
- Adresse postale.
- Localisation géographique (latitude / longitude).
- Adresse email de contact.
- Téléphone.
- Site web.
- Statut (actif / inactif), à confirmer.
- Identifiant BASH futur, facultatif.

La structure exacte doit être comparée aux champs et données déjà présents dans le projet.

## 3. Utilisation par les événements

Un événement référence le club via un identifiant central (`clubId` correspondant au UID ou ID de l'entrée dans Craft).

Le site sportif doit pouvoir :
1. récupérer la liste des clubs disponibles via une API de consultation ;
2. sélectionner le club concerné ;
3. transmettre la référence du club avec l'événement.

Belairmodels résout la référence et utilise les informations de sa propre fiche club. Les sites sportifs ne peuvent pas créer ou modifier les fiches.

## 4. API clubs

Prévoir un endpoint de consultation permettant aux sites sportifs de récupérer le référentiel central des clubs. Le format technique de transmission de la référence du club reste à définir (UID Craft ou ID Craft à l'étude).

## 5. Intégration BASH

L'intégration avec BASH est envisagée à terme, mais ne doit pas bloquer la première version.

**PROPOSITION :** prévoir un champ de correspondance facultatif `bashClubId` ou une table de mapping externe, selon le modèle Craft existant et les conventions BASH.

Ne pas considérer BASH comme propriétaire effectif des données tant que cette décision et l'intégration n'ont pas été formellement définies.
