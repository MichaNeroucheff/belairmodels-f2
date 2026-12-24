# Belairmodels Sport

Documentation de référence pour l'évolution de la partie Sport / Compétition de Belairmodels et la mise en place de sites autonomes par section de compétition.

**Statut :** structure Craft CMS auditée — documentation harmonisée.

## Objectifs

- Définir l'architecture fonctionnelle et technique des sites sportifs.
- Formaliser les échanges entre les sites sportifs et Belairmodels.
- Centraliser les événements fédéraux tout en conservant l'autonomie éditoriale des sections.
- Préparer une future intégration avec BASH sans en faire une dépendance initiale.

## État actuel du projet

- **Sites centraux** : Belairmodels (Multilingue FR, NL, EN, DE) opérationnel.
- **Structures Sport (Craft)** : Les fondations techniques (Clubs, Competition Sections, Events enrichis) sont **présentes** et documentées dans `docs/audit/`.
- **Synchronisation** : Les champs techniques de provenance existent, mais le mécanisme de synchronisation API et la réception automatique des événements restent à développer.
- **Sites Sportifs** : Le modèle de sites autonomes (Craft Free) est validé mais pas encore déployé.

## Principes de lecture

- Les éléments marqués **VALIDÉ** correspondent aux décisions déjà prises.
- Les éléments marqués **PROPOSITION** sont des recommandations à confirmer.
- Les éléments marqués **À DÉFINIR** nécessitent une décision ou un audit.
- Ne pas déduire la structure Craft existante de cette documentation : elle doit être vérifiée dans les fichiers `config/` du projet.

## Documents

1. `01-vision/principles.md` — vision et principes.
2. `02-architecture/system-architecture.md` — architecture générale.
3. `02-architecture/sport-sites.md` — périmètre des sites sportifs.
4. `03-data-model/events.md` — modèle événement.
5. `03-data-model/clubs.md` — répertoire central des clubs.
6. `03-data-model/competition-sections.md` — référentiel des sections de compétition.
7. `04-api/api-overview.md` — principes API.
8. `05-workflows/event-lifecycle.md` — cycle de vie et modération.
9. `07-roadmap/phases.md` — étapes proposées.
10. `08-decisions/decision-log.md` — décisions et points ouverts.

## Prochaine étape

La configuration Craft CMS a été auditée et la documentation harmonisée. La prochaine étape consiste à définir les spécifications techniques du contrat API de synchronisation et les règles métier de modération.
