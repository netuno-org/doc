---
sidebar_position: 12
id: permissions
title: Permissions
sidebar_label: Permissions
---

Comment l'accès au backoffice est contrôlé par rôles et organisations.

## Introduction

CLUAR contrôle l'accès au backoffice via des **rôles** (groupes), attribués à des personnes au sein d'une **organisation**. Chaque service REST du serveur est classé dans une catégorie d'accès, et seul celui qui a le bon rôle, dans la bonne organisation, peut l'utiliser.

## Rôles

Il existe 5 rôles prédéfinis (`user_group`) :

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

Une personne n'a un rôle **que dans le contexte d'une organisation** — le lien se fait dans `Organisation > Membres` (`organization_people`), en associant Personne + Organisation + Rôle.

Aujourd'hui, il n'existe qu'une seule organisation, avec le code `admins`, et c'est en elle que toutes les permissions sont vérifiées. L'entité `organization` prend en charge une hiérarchie (`parent_id`, organisations « parentes »), mais cette hiérarchie n'est pas encore utilisée dans les règles de permission actuelles — toutes les vérifications pointent directement vers l'organisation `admins`.

## Premier accès au mode édition

CLUAR distingue deux endroits différents où l'on se connecte :

- Le **backoffice de Netuno** (port `9000` en développement) — c'est là que l'on gère directement les utilisateurs Netuno (`netuno_user`, le couple nom d'utilisateur/mot de passe) et toutes les entités, y compris Personne et Rôles.
- L'**Espace réservé** du site lui-même (`/login`, port `3000` en développement) — c'est là que l'éditeur de contenu se connecte au quotidien, pour accéder au mode édition des pages.

Pour entrer dans l'Espace réservé et disposer du mode édition, il faut un utilisateur Netuno avec identifiants qui soit associé à une **Personne**, liée à l'organisation `admins` avec le rôle **Administrateur** ou **Éditeur** (voir [Organisation](#organisation) ci-dessus).

### Utilisateur par défaut

Le fichier `server/setup/030-people.js` de CLUAR crée déjà, par défaut, une Personne « admin » liée à l'utilisateur Netuno ayant `id: 2`, et le fichier `server/setup/050-organization_people.js` lie déjà cette Personne à l'organisation `admins` avec le rôle **Administrateur** — autrement dit, cet utilisateur naît déjà avec un accès total.

Les identifiants de cet utilisateur par défaut sont :

```
utilisateur: admin
mot de passe: admin
```

Avec ces identifiants, on peut entrer directement dans l'Espace réservé (`/login`) en tant qu'Administrateur — sans avoir besoin d'aucune étape supplémentaire dans le backoffice de Netuno au préalable.

:::info Changez le mot de passe par défaut en production
`admin`/`admin` est un identifiant connu et prévisible. Avant qu'un site ne passe en production, changez le mot de passe de cet utilisateur (ou créez un nouvel Administrateur et désactivez celui-ci).
:::

### Créer de nouveaux utilisateurs

Il existe deux parcours possibles :

**Par l'Espace réservé (recommandé) :** dans `Utilisateurs > Créer un utilisateur`, un seul formulaire demande nom, nom d'utilisateur, mot de passe, e-mail, Organisation et Rôle — et crée tout d'un coup : l'utilisateur Netuno, la Personne (déjà liée à cet utilisateur) et le rattachement à l'organisation/rôle choisis. Il n'est pas nécessaire de passer par le backoffice de Netuno.

**Uniquement par le backoffice de Netuno :** comme le backoffice donne un accès direct à toutes les entités, il est aussi possible de faire les mêmes 3 étapes manuellement, sans en sortir :

1. Créer l'utilisateur Netuno (`netuno_user`), avec le nom d'utilisateur/mot de passe choisis.
2. Créer une **Personne**, en l'associant à cet utilisateur Netuno.
3. Dans `Organisation > Membres`, associer cette Personne à l'organisation `admins`, avec le rôle Administrateur ou Éditeur.

Dans les deux cas, la personne créée peut déjà se connecter à `/login` et avoir accès au mode édition.

## Comment les permissions sont appliquées

Chaque service du serveur est classé dans l'une de ces catégories, définies dans `server/core/cluar.permission.*` :

| Catégorie | Qui y a accès | Exemples |
|---|---|---|
| **Publics** | Toute personne, sans connexion | Contact, avatar, connexion |
| **Gestion de contenu** | Administrateur + Éditeur | Pages, versions, composants, dictionnaire, actions |
| **Administration du site** | Administrateur uniquement | Configurations, langues, synchronisation |
| **Gestion des accès** | Administrateur uniquement | Organisations, personnes, utilisateurs |

Tout service qui n'est pas listé dans l'une de ces catégories est **refusé par défaut** — c'est une décision délibérée du code (explicitement commentée dans le fichier), afin qu'oublier de classer un nouveau service entraîne un blocage, et non un accès libre par négligence.

:::info Les permissions ne sont pas appliquées en environnement de développement
En environnement `dev`, `cluar.permission.*` libère tous les services dès le début, avant toute vérification — autrement dit, **les permissions ne sont réellement appliquées qu'en production/staging**. Lors de tests locaux, tout utilisateur connecté a accès à tout, indépendamment de son rôle.
:::

## Interface : le menu filtre aussi selon la permission

En plus du blocage côté serveur, le menu latéral de l'Espace réservé (`website/src/components/SideMenu`) filtre également les éléments visibles selon le rôle de la personne connectée — pour ne pas afficher des options qu'elle n'aurait pas la permission d'utiliser.

:::info Maintenir les deux listes synchronisées
La liste de « qui peut voir quoi » dans `SideMenu` est maintenue manuellement alignée avec `cluar.permission.*`, `cluar.permission.*` et `cluar.permission.*` de `cluar.permission.*` — ce sont deux listes séparées, une dans le frontend et une dans le backend. Lors de l'ajout d'un nouveau service protégé, il faut mettre à jour les deux ; ne changer que le serveur masque l'erreur (le menu continue d'afficher une option qui sera en pratique refusée), et ne changer que le menu ne protège rien réellement.
:::

## Comment protéger un nouveau service

1. Créez le service normalement dans `server/services/`.
2. Ajoutez le chemin du service (`path/method`) à la bonne liste dans `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` ou `cluar.permission.*` — selon qui doit pouvoir l'utiliser. S'il est public, ajoutez-le à `cluar.permission.*`.
3. Si le service a un élément correspondant dans le menu de l'Espace réservé, mettez aussi à jour `SideMenu` pour que le filtre corresponde bien à la permission réelle.