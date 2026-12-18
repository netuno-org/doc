---
sidebar_position: 12
id: permissions
title: Permissions
sidebar_label: Permissions
---

Comment l'accès au backoffice est contrôlé par les rôles et les organisations.

## Introduction

CLUAR contrôle l'accès au backoffice via des **rôles** (groupes), attribués à des personnes au sein d'une **organisation**. Chaque service REST du serveur est classé dans une catégorie d'accès, et seules les personnes ayant le bon rôle, au sein de la bonne organisation, peuvent l'utiliser.

## Rôles

Il existe 5 rôles pré-créés (`user_group`) :

| Code | Nom |
|---|---|
| `administrator` | Administrateur |
| `editor` | Éditeur |
| `author` | Auteur |
| `contributor` | Collaborateur |
| `subscriber` | Abonné |

:::info Tous les rôles n'ont pas encore de permissions attribuées
Aujourd'hui, seuls **Administrateur** et **Éditeur** ont réellement accès à quelque chose — ce sont les seuls rôles référencés dans les règles d'accès (voir ci-dessous). Auteur, Collaborateur et Abonné existent déjà comme option dans le formulaire, mais n'ont encore aucun accès configuré ; attribuer l'un de ces rôles à quelqu'un ne lui donne, aujourd'hui, accès à rien dans le backoffice.
:::

## Organisation

Une personne n'a de rôle **que dans le contexte d'une organisation** — le lien est établi dans `Organisation > Membres` (`organization_people`), en associant Personne + Organisation + Rôle.

Aujourd'hui, il n'existe qu'une seule organisation, avec le code `admins`, et c'est dans celle-ci que toutes les permissions sont vérifiées. L'entité `organization` prend en charge la hiérarchie (`parent_id`, organisations « parentes »), mais cette hiérarchie n'est pas encore utilisée dans les règles de permission actuelles — toutes les vérifications pointent directement vers l'organisation `admins`.

## Premier accès au mode d'édition

CLUAR distingue deux endroits différents où l'on se connecte :

- Le **backoffice Netuno** (port `9000` en développement) — c'est là que l'on gère directement les utilisateurs Netuno (`netuno_user`, le couple nom d'utilisateur/mot de passe) et toutes les entités, y compris Personne et Rôles.
- L'**Espace Réservé** du site lui-même (`/login`, port `3000` en développement) — c'est là que l'éditeur de contenu se connecte au quotidien, pour accéder au mode d'édition des pages.

Pour entrer dans l'Espace Réservé et disposer du mode d'édition, il faut un utilisateur Netuno avec un identifiant associé à une **Personne**, liée à l'organisation `admins` avec le rôle **Administrateur** ou **Éditeur** (voir [Organisation](#organisation) ci-dessus).

### Utilisateur par défaut

Le fichier `server/setup/030-people.js` de CLUAR crée déjà, par défaut, une Personne « admin » liée à l'utilisateur Netuno d'`id: 2`, et `server/setup/050-organization_people.js` lie déjà cette Personne à l'organisation `admins` avec le rôle **Administrateur** — autrement dit, cet utilisateur est déjà créé avec un accès total.

L'identifiant de cet utilisateur par défaut est :

```
utilisateur: admin
mot de passe: admin
```

Avec ces identifiants, il est possible d'entrer directement dans l'Espace Réservé (`/login`) en tant qu'Administrateur — sans avoir besoin d'aucune étape supplémentaire dans le backoffice Netuno au préalable.

:::info Changez le mot de passe par défaut en production
`admin`/`admin` est un identifiant connu et prévisible. Avant qu'un site ne passe en production, changez le mot de passe de cet utilisateur (ou créez un nouvel Administrateur et désactivez celui-ci).
:::

### Créer de nouveaux utilisateurs

Il existe deux parcours possibles :

**Par l'Espace Réservé (recommandé) :** dans `Utilisateurs > Créer un utilisateur`, un seul formulaire demande le nom, l'identifiant, le mot de passe, l'e-mail, l'Organisation et le Rôle — et crée tout d'un coup : l'utilisateur Netuno, la Personne (déjà liée à cet utilisateur) et le lien vers l'organisation/rôle choisis. Il n'est pas nécessaire de passer par le backoffice Netuno.

**Uniquement via le backoffice Netuno :** comme le backoffice donne un accès direct à toutes les entités, il est aussi possible de faire manuellement les mêmes 3 étapes, sans en sortir :

1. Créer l'utilisateur Netuno (`netuno_user`), avec l'identifiant/mot de passe choisis.
2. Créer une **Personne**, en l'associant à cet utilisateur Netuno.
3. Dans `Organisation > Membres`, associer cette Personne à l'organisation `admins`, avec le rôle Administrateur ou Éditeur.

Dans les deux cas, la personne créée peut déjà se connecter à `/login` et accéder au mode d'édition.

## Comment les permissions sont appliquées

Chaque service du serveur est classé dans l'une de ces catégories, définies dans `server/core/cluar.permission.*` :

| Catégorie | Qui y a accès | Exemples |
|---|---|---|
| **Publics** | Toute personne, sans connexion | Contact, avatar, connexion |
| **Gestion de contenu** | Administrateur + Éditeur | Pages, versions, composants, dictionnaire, actions |
| **Administration du site** | Administrateur uniquement | Configurations, langues, synchronisation |
| **Gestion des accès** | Administrateur uniquement | Organisations, personnes, utilisateurs |

Tout service qui n'est pas listé dans l'une de ces catégories est **refusé par défaut** — c'est une décision délibérée du code (explicitement commentée dans le fichier), afin que l'oubli de classer un nouveau service entraîne un blocage, et non un accès libre par inadvertance.

:::info Les permissions ne sont pas appliquées en environnement de développement
En environnement `dev`, `cluar.permission.*` libère tous les services dès le début, avant toute vérification — autrement dit, **les permissions ne sont réellement appliquées qu'en production/staging**. Lors de tests locaux, tout utilisateur connecté a accès à tout, indépendamment du rôle.
:::

## Interface : le menu filtre aussi par permission

En plus du blocage côté serveur, le menu latéral de l'Espace Réservé (`website/src/components/SideMenu`) filtre aussi les éléments visibles selon le rôle de la personne connectée — afin de ne pas afficher d'options qu'elle n'aurait pas la permission d'utiliser.

:::info Maintenir les deux listes synchronisées
La liste de « qui peut voir quoi » dans `SideMenu` est maintenue manuellement alignée avec `cluar.permission.*`, `cluar.permission.*` et `cluar.permission.*` de `cluar.permission.*` — ce sont deux listes séparées, l'une dans le frontend et l'autre dans le backend. Lorsque l'on ajoute un nouveau service protégé, il faut mettre à jour les deux ; ne modifier que le serveur masque l'erreur (le menu continue d'afficher une option qui, en pratique, sera refusée), et ne modifier que le menu ne protège rien en réalité.
:::

## Comment protéger un nouveau service

1. Créez le service normalement dans `server/services/`.
2. Ajoutez le chemin du service (`path/method`) à la bonne liste dans `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` ou `cluar.permission.*` — selon qui doit pouvoir l'utiliser. S'il est public, ajoutez-le à `cluar.permission.*`.
3. Si le service a un élément correspondant dans le menu de l'Espace Réservé, mettez également à jour `SideMenu` pour que le filtre corresponde bien à la permission réelle.