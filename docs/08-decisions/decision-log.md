# Decision Log — Belairmodels Sport

Ce document consigne les décisions prises pendant le cadrage. Les décisions validées ne doivent être modifiées qu'après discussion et mise à jour de ce journal.

## ADR-001 — Autorisation de soumission des événements

**Statut : VALIDÉ**

Seul le responsable sportif est autorisé à soumettre un événement à Belairmodels.

Contexte : les sites sportifs utiliseront Craft CMS Free avec un seul accès administrateur pour des raisons budgétaires.

Conséquence : pas de système complexe de permissions dans la première version. Le mécanisme API reste technique et indépendant du compte utilisateur.

## ADR-002 — Modération des modifications publiées

**Statut : VALIDÉ**

Lorsqu'un événement publié est modifié, l'éditeur LBA décide si une nouvelle validation est nécessaire.

Conséquence : le système doit permettre de présenter les modifications à l'éditeur et d'enregistrer sa décision.

## ADR-003 — Propriété des informations des clubs

**Statut : VALIDÉ**

Belairmodels est l'unique propriétaire du répertoire des clubs.

Conséquence : les sites sportifs peuvent consulter et référencer les clubs, mais pas créer ni modifier leurs fiches.

## ADR-004 — Calendrier central

**Statut : VALIDÉ**

Le calendrier central présente tous les événements validés, toutes sections de compétition confondues.

Des filtres seront ajoutés pour la section de compétition et le niveau national / international. La vue globale existante est conservée.

## ADR-005 — Instances Craft des sections de compétition

**Statut : VALIDÉ**

Chaque section de compétition dispose d'un site Craft CMS autonome. Les sites utiliseront Craft CMS Free avec un seul accès administrateur.

Exemples : `f3b.belairmodels.be`, `f9u.belairmodels.be`, `f3a.belairmodels.be`.

Chaque site peut choisir ses langues selon les besoins de la section de compétition.

## ADR-006 — Association de plusieurs sections de compétition
**Statut : VALIDÉ**
Un événement peut être associé à plusieurs sections de compétition.
Conséquence : La propriété métier `competitionSections` (champ `fieldCompetitionSections` dans Craft) permet des relations multiples. Le calendrier central doit pouvoir filtrer et afficher l'événement pour chaque section de compétition concernée.

## Décisions / sujets encore ouverts
- Les événements historiques doivent-ils conserver un instantané des données du club ?
- Quels champs sont obligatoires lors d'une soumission ?
- Quelle politique de validation appliquer aux modifications mineures ?
- Comment gérer les événements terminés, annulés ou retirés ?
- Quel format d'authentification API retenir ?
- Quel mécanisme de partage / synchronisation du référentiel des clubs sera utilisé ? (Le format technique de transmission reste à définir).
- Quel sera le périmètre et le calendrier de l'intégration BASH ?
