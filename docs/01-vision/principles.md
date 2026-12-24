# Belairmodels Sport — Principes

## 1. Vision

Belairmodels est le site central de la LBA-BML. La partie Sport / Compétition sera complétée par des sites autonomes pour les différentes sections de compétition d'aéromodélisme.

L'objectif est de permettre à chaque section sportive de gérer ses propres contenus et événements, tout en centralisant sur Belairmodels les événements validés destinés au public.

## 2. Principes validés

### Autonomie éditoriale des sections de compétition

Chaque section sportive dispose de son propre site Craft CMS et gère ses pages, actualités et événements.

Exemples de domaines :
- `f3b.belairmodels.be`
- `f9u.belairmodels.be`
- `f3a.belairmodels.be`

Chaque site choisit les langues réellement nécessaires. Il n'est pas obligatoire de proposer les quatre langues du site central.

### Contrôle fédéral

Belairmodels reste maître de ce qui est publié dans son calendrier central. La transmission d'un événement par une section ne déclenche pas automatiquement sa publication.

### Responsable sportif

**VALIDÉ :** seul le responsable sportif est autorisé à soumettre un événement à Belairmodels.

Pour des raisons budgétaires, chaque site sportif utilisera Craft CMS Free avec un seul accès administrateur. Le responsable sportif utilisera cet accès.

L'authentification technique de l'API doit rester indépendante du compte utilisateur et ne pas exposer les clés API dans l'interface.

### Propriété des données clubs

**VALIDÉ :** le répertoire des clubs est exclusivement géré par Belairmodels. Les sites sportifs peuvent consulter et sélectionner les clubs, mais ne peuvent ni créer ni modifier leurs fiches.

### Calendrier central

**VALIDÉ :** le calendrier central présente tous les événements validés, toutes sections de compétition confondues.

Des filtres permettront de sélectionner une section de compétition et le niveau de compétition (national ou international).

## 3. Répartition des responsabilités

### Site sportif
- Pages de contenu de la section de compétition.
- Actualités propres à la section de compétition.
- Création et gestion des événements de la section de compétition.
- Soumission explicite des événements à Belairmodels.
- Consultation du répertoire central des clubs.

### Belairmodels
- Répertoire officiel des clubs.
- Référentiel des sections de compétition.
- Réception des événements transmis.
- Contrôle éditorial et décision de publication.
- Calendrier fédéral public.
- Conservation de la provenance et de l'historique des événements fédéraux.

## 4. Évolution future

L'architecture doit permettre une intégration future avec BASH, notamment pour les données des clubs. Cette intégration n'est pas une dépendance de la première version.

## 5. Principes techniques proposés

- API sécurisée entre les sites sportifs et Belairmodels.
- Identifiants externes stables pour éviter les doublons.
- Synchronisation et publication traitées comme deux états indépendants.
- Historique des modifications et des décisions éditoriales.
- Transmission robuste avec possibilité de réessai en cas d'erreur réseau.
