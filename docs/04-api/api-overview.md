# API — Vue d'ensemble

## 1. Objectif

Permettre aux sites sportifs de transmettre des événements à Belairmodels et de consulter le répertoire central des clubs.

## 2. Principes validés

- Seul le responsable sportif déclenche la soumission depuis le site sportif.
- La communication entre les serveurs est réalisée par une API sécurisée.
- Les credentials API sont propres à chaque site sportif.
- L'authentification technique est indépendante du compte administrateur Craft.
- La réception d'une donnée ne déclenche pas automatiquement sa publication.

## 3. Opérations envisagées

Les routes ci-dessous sont des exemples de conception, pas un contrat API validé. Le mécanisme d'identification des événements (basé sur `sourceSection` et `sourceEventID`) sera précisément défini lors de la spécification du contrat API.

| Méthode | Route indicative | Fonction |
|---|---|---|
| POST | `/api/events` | Soumettre un événement |
| PUT | `/api/events/{sourceSection}/{sourceEventID}` | Transmettre une mise à jour |
| POST | `/api/events/{sourceSection}/{sourceEventID}/cancel` | Signaler une annulation |
| GET | `/api/events/{sourceSection}/{sourceEventID}/status` | Consulter le statut |
| GET | `/api/clubs` | Consulter les clubs disponibles |

La conception finale devra définir les schémas JSON, codes HTTP, erreurs, versionnement et règles d'idempotence.

## 4. Fiabilité

**PROPOSITION :** utiliser une file d'attente ou un mécanisme Outbox côté site sportif afin qu'une erreur réseau ne perde pas une soumission et qu'un envoi puisse être réessayé.

Les opérations de création et mise à jour doivent être idempotentes afin d'éviter les doublons.

## 5. Sécurité

À spécifier :
- Authentification machine-à-machine.
- Credentials distincts par site.
- Rotation et révocation des secrets.
- HTTPS obligatoire.
- Validation stricte de la section associée aux credentials.
- Journalisation des soumissions.
- Protection contre les rejeux et les soumissions non autorisées.

## 6. À définir

- Format d'authentification (token, signature ou autre).
- Versionnement des endpoints.
- Politique de retry.
- Limites de requêtes.
- Gestion des suppressions / annulations.
- Format de réponse et de suivi éditorial.
