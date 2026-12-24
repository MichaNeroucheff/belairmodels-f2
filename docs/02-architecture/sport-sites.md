# Sites sportifs autonomes

## 1. Périmètre fonctionnel envisagé

Chaque site sportif doit rester simple à administrer.

### Pages de contenu
Exemples de contenus envisagés :
- À propos de la section de compétition.
- Règlement FAI de la section.
- Équipe.
- Résultats nationaux.
- Résultats internationaux.
- Documents utiles.

La structure exacte des sections, entry types et champs reste à définir après audit et conception détaillée.

### Actualités
Les actualités sont propres au site sportif et ne remontent pas automatiquement sur Belairmodels.

### Événements
Chaque site gère les événements de sa section de compétition et permet au responsable sportif de les soumettre à Belairmodels.

### Langues
Chaque responsable choisit les langues utiles à son site, selon ses capacités et ses besoins. Le site central reste en FR / NL / EN / DE.

## 2. Contraintes d'administration

**VALIDÉ :**
- Craft CMS Free par section sportive.
- Un seul accès administrateur par site.
- Le responsable sportif est l'utilisateur habilité à soumettre les événements.

Il n'est donc pas prévu de construire un système complexe de rôles et permissions sur chaque site dans la première version.

## 3. Configuration propre à chaque site

**PROPOSITION :**
- Identifiant stable de la section (ex. `f3b`).
- Nom et section de compétition concernée.
- URL du site.
- Credentials API propres à l'instance.
- Langues activées.
- Coordonnées du responsable sportif, si nécessaire.

Les secrets API doivent être stockés de manière sécurisée côté serveur et jamais exposés au navigateur.

## 4. Mutualisation

**PROPOSITION :** développer un composant commun réutilisable pour les sites sportifs (plugin Craft ou package), contenant la logique API, les modèles d'échange et la synchronisation.

Les templates et contenus restent indépendants.
