---
sidebar_position: 2
id: apps
title: Applications
---

Netuno est un serveur multi-applications qui répartit l'accès aux applications via des domaines et des sous-domaines.

De multiples applications web peuvent être publiques ou privées, car Netuno réalise la construction de back-offices. Ainsi, en règle générale, les applications disposent toujours d'un accès privé, mais l'interface publique est facultative.

Lorsque vous développez plusieurs applications dans Netuno, elles peuvent être découplées ou même couplées au niveau de la base de données.

Cela signifie que nous pouvons partager la même base de données entre plusieurs applications ou avoir des bases de données séparées pour chaque application.

## Dossier des applications

Les applications se trouvent dans le dossier `apps` à la racine de Netuno.

C'est là que se trouvent toutes les applications que Netuno peut utiliser.

Lorsque nous créons une nouvelle application avec la commande :

- `./netuno app`

Un dossier portant le nom de l'application est créé dans le dossier `apps` pour contenir toute la structure de l'application.

Lorsqu'il est nécessaire d'utiliser une application existante, comme une application disponible sur GIT, il faut la cloner dans le dossier `apps`.

## Applications externes

Netuno permet d'avoir des applications en dehors du dossier `apps`.

Pour configurer une application externe, il faut créer le fichier `nom-application.json` dans le dossier `apps`.

Ce fichier JSON doit contenir un objet avec la clé `home` et le chemin du dossier où se trouve l'application externe.

> Il peut s'agir d'un chemin absolu, relatif, en général toute forme de définition du chemin fonctionne, tant que le chemin est correct.

Exemple avec le chemin complet :

```json title="apps/mon_app.json"
{
  "home": "/home/utilisateur/projets/mon_app"
}
```

Exemple avec le chemin relatif à partir du dossier `apps` :

```json title="apps/appli.json"
{
  "home": "../../../Développement/appli"
}
```

Exemple avec un raccourci spécial dans le chemin, relatif au dossier racine de l'utilisateur :

```json title="apps/mon_app.json"
{
  "home": "~/Projets/MonApp"
}
```

Dans le fichier JSON, il est possible d'écraser n'importe quelle configuration de l'application ; ajoutez dans l'objet JSON la configuration de l'application que vous souhaitez modifier.

## Adresse de l'application

Netuno effectue automatiquement la répartition de l'accès aux applications via le domaine et le sous-domaine.

Lorsqu'une requête arrive dans Netuno, le domaine est traité comme suit :

- `http://`**mon-app-sous-domaine**`.mon-domaine.org/`

Netuno recherche jusqu'au premier point s'il existe une application portant ce nom.

> Étant donné que le caractère `-` (trait d'union) dans le sous-domaine est automatiquement remplacé par `_` (tiret bas) pour le nom de l'application.
>
> Car le `-` (trait d'union) n'est pas un caractère valide dans le nom de l'application et le `_` (tiret bas) n'est pas un caractère valide dans le domaine.
>
> Cette adaptation est donc effectuée automatiquement en interne dans Netuno.

Si une application portant ce nom existe, c'est elle qui recevra la requête.

Si aucune application portant ce nom n'existe, la requête sera transmise à l'application par défaut (_default_).

Cette résolution de domaines fonctionne également dans le cas d'un sous-sous-domaine, par exemple :

- `http://`**mon-app-sous-sous-domaine**`.sous-domaine.mon-domaine.org/`

Autrement dit, jusqu'au premier point est définie l'application qui recevra la requête à traiter.

Et Netuno permet également de définir une adresse exacte avec domaine pour l'application ; il suffit de définir l'adresse exacte à laquelle l'application fonctionnera.

Avec la configuration de `host` et de `url` dans les applications, il est possible de personnaliser les adresses, voir davantage à ce sujet dans :

- [Personnaliser les URL](/docs/academy/server/custom-urls)

> L'utilisation de la forme automatique pour traiter les domaines permet le fonctionnement des applications dans la grande majorité des cas ; si malgré tout il existe des situations nécessitant une adresse complètement différente et spécifique au fonctionnement de l'application, il est alors nécessaire de la définir dans sa configuration.

## Applications découplées sur plusieurs bases de données

Lorsqu'il s'agit d'applications aux périmètres complètement distincts, il n'a pas de sens qu'elles partagent la même base de données.

Imaginez que vous avez une application pour l'envoi de Newsletter, une autre pour gérer des Livres et une autre pour gérer les Livraisons, aucune n'ayant besoin d'informations stockées dans une autre application ; elles sont complètement indépendantes.

Ainsi, il n'y a aucune raison qu'elles partagent la même base de données ; chacune doit plutôt avoir sa propre base de données :

![Applications découplées.](/docs/assets/business/apps-db-pt-desacopladas.svg "Applications découplées.")

De cette façon, aucune application ne connaît les informations stockées dans les autres applications et tout son fonctionnement est indépendant des autres applications existantes.

## Applications couplées sur la même base de données

Lorsque nous travaillons avec des applications qui doivent partager des informations et qu'il peut y avoir un grand volume de données, le partage de la base de données est la solution la plus viable en termes de performance, mais ce n'est pas la meilleure solution en termes de sécurité et d'intégrité des données.

Ainsi, pour des raisons de sécurité et d'intégrité, on crée normalement de grandes applications web où tout est centralisé dans une application complexe qui utilise sa base de données exclusive ; si l'application a besoin de données externes, elle peut alors s'intégrer à d'autres bases de données et services web si nécessaire.

Dans ce cas, Netuno fournit déjà tous les moyens pour le développement de ce type d'applications, mais offre également une bonne solution pour les applications ayant une base de données partagée.

Le principal problème étant la sécurité et l'intégrité des données, avec Netuno, lorsque plusieurs applications utilisent la même base de données, elles sont automatiquement limitées à leurs tables qui sont liées à leurs formulaires.

Il permet de partager le formulaire et, par conséquent, sa table avec les autres applications qui sont couplées dans la base de données.

Imaginez le scénario où vous avez une application pour la gestion de clients, une autre pour la gestion de fournisseurs et une autre pour la facturation ; en effet, vous aurez aussi bien des factures de fournisseurs à payer que des factures de clients à recevoir.

L'application de clients ne doit pas partager de données avec l'application de fournisseurs ; ce sont des applications distinctes.

Mais l'application de facturation doit s'intégrer aux deux applications pour obtenir les données de l'application de clients et de fournisseurs, afin de pouvoir relier les factures et gérer les encaissements et paiements dans les différentes situations.

![Applications couplées.](/docs/assets/business/apps-db-pt-acopladas.svg "Applications couplées.")

Pour garantir que les applications n'interfèrent pas avec les données sensibles les unes des autres, il est également recommandé d'utiliser des accès à la base de données distincts pour chaque application, et l'on peut encore contrôler via la base de données leurs accès aux tables afin de garantir qu'il n'y ait pas d'interférence indésirable.

Pour le reste, Netuno effectue le contrôle pour séparer ce qui appartient à une application ou à une autre, ainsi que ce qui est partagé entre elles.