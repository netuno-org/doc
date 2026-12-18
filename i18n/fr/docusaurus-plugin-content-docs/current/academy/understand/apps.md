---
sidebar_position: 2
id: apps
title: Applications
---

Netuno est un serveur multi-applications qui distribue l'accès aux applications via des domaines et des sous-domaines.

De multiples applications web peuvent être publiques ou privées, car Netuno réalise la construction de back-offices. Ainsi, par défaut, les applications disposent toujours d'un accès privé, mais l'interface publique est facultative.

Lors du développement de multiples applications sur Netuno, celles-ci peuvent être découplées ou couplées au niveau de la base de données.

Cela signifie que nous pouvons partager la même base de données entre plusieurs applications ou avoir des bases de données séparées pour chaque application.

## Dossier des applications

Les applications se trouvent dans le dossier `apps` à la racine de Netuno.

C'est là que se trouvent toutes les applications que Netuno peut utiliser.

Lorsque nous créons une nouvelle application avec la commande :

- `./netuno app`

Un dossier portant le nom de l'application est créé dans le dossier `apps` pour contenir toute la structure de l'application.

Lorsqu'il est nécessaire d'utiliser une application existante, comme une application disponible sur GIT, elle doit être clonée
dans le dossier `apps`.

## Applications externes

Netuno permet d'avoir des applications en dehors du dossier `apps`.

Pour configurer une application externe, il faut créer le fichier `nom-application.json` dans le dossier `apps`.

Ce fichier JSON doit contenir un objet avec la clé `home` et le chemin du dossier où se trouve l'application externe.

> Il peut s'agir d'un chemin absolu, relatif ; normalement, toute forme de définition du chemin fonctionne, tant que le
> chemin est correct.

Exemple avec le chemin complet :

```json title="apps/mon_app.json"
{
  "home": "/home/utilisateur/projets/mon_app"
}
```

Exemple avec le chemin relatif depuis le dossier `apps` :

```json title="apps/cluar.json"
{
  "home": "../../../Développement/cluar"
}
```

Exemple avec un raccourci spécial dans le chemin, relatif au dossier racine de l'utilisateur :

```json title="apps/mon_application.json"
{
  "home": "~/Projets/MonApplication"
}
```

Dans le fichier JSON, il est possible de remplacer n'importe quelle configuration de l'application ; ajoutez dans l'objet JSON la
configuration de l'application que vous souhaitez modifier.

## Adresse de l'application

Netuno distribue automatiquement l'accès aux applications via le domaine et le sous-domaine.

Lorsqu'une requête arrive à Netuno, le domaine est traité de la manière suivante :

- `http://`**mon-app-sous-domaine**`.mon-domaine.org/`

Netuno cherche jusqu'au premier point s'il existe une application portant ce nom.

> Le caractère `-` (trait d'union) dans le sous-domaine est automatiquement remplacé par `_` (tiret bas) pour le nom de l'application.
> 
> Car le `-` (trait d'union) n'est pas un caractère valide dans le nom de l'application et le `_` (tiret bas) n'est pas un caractère valide dans le domaine.
> 
> Cette adaptation est donc effectuée automatiquement en interne dans Netuno.

S'il existe une application portant ce nom, c'est elle qui recevra la requête.

Si aucune application portant ce nom n'existe, la requête sera transmise à l'application par défaut (_default_).

Cette résolution de domaines fonctionne également lorsqu'il s'agit d'un sous-sous-domaine, par exemple :

- `http://`**mon-app-sous-sous-domaine**`.sous-domaine.mon-domaine.org/`

C'est-à-dire que jusqu'au premier point, on définit quelle sera l'application qui recevra la requête à traiter.

Et Netuno permet également de définir une adresse exacte avec un domaine pour l'application ; il suffit de définir l'adresse exacte à laquelle l'application fonctionnera.

Avec la configuration de `host` et de `url` dans les applications, il est possible de personnaliser les adresses, voir plus d'informations à ce sujet :

- [Personnaliser les URLs](/docs/academy/server/custom-urls)

> L'utilisation de la méthode automatique pour traiter les domaines permet le fonctionnement des applications dans la grande majorité des cas. Cependant, s'il existe malgré tout des situations nécessitant une adresse complètement différente et spécifique pour le fonctionnement de l'application, il est alors nécessaire de la définir dans sa configuration.

## Applications découplées sur plusieurs bases de données

Lorsqu'il s'agit d'applications aux périmètres complètement distincts, il n'est pas pertinent qu'elles partagent la même base de données.

Imaginez que vous avez une application pour l'envoi de newsletters, une autre pour gérer des livres et une autre pour gérer les livraisons ; aucune n'a besoin d'informations stockées dans une autre application, elles sont complètement indépendantes.

Ainsi, il n'y a aucune raison pour qu'elles partagent la même base de données ; chacune devrait plutôt avoir sa propre base de données :

![Applications découplées.](/docs/assets/business/apps-db-pt-desacopladas.svg "Applications découplées.")

De cette manière, aucune application ne connaît les informations stockées dans les autres applications et tout son fonctionnement est indépendant des autres applications existantes.

## Applications couplées à la même base de données

Lorsque nous travaillons avec des applications qui doivent partager des informations et qui peuvent impliquer un grand volume de données, le partage de la base de données est la solution la plus viable en termes de performances, mais ce n'est pas la meilleure solution en termes de sécurité et d'intégrité des données.

Ainsi, pour des raisons de sécurité et d'intégrité, on crée habituellement de grandes applications web où tout est centralisé dans une application complexe qui utilise sa propre base de données exclusive. Si l'application a besoin de données externes, elle peut s'intégrer à d'autres bases de données et à des services web si nécessaire.

Dans ce cas, Netuno fournit déjà tous les moyens pour le développement de ce type d'applications, mais offre également une bonne solution pour les applications avec une base de données partagée.

Le principal problème étant la sécurité et l'intégrité des données, avec Netuno, lorsque plusieurs applications utilisent la même base de données, elles sont automatiquement limitées à leurs tables liées à leurs formulaires.

Il permet de partager le formulaire et, par conséquent, sa table avec les autres applications couplées à la base de données.

Imaginez le scénario où vous avez une application pour la gestion des clients, une autre pour la gestion des fournisseurs et une autre pour la facturation ; en effet, vous aurez à la fois des factures de fournisseurs à payer et des factures de clients à recevoir.

L'application client ne doit pas partager de données avec l'application fournisseur ; ce sont des applications distinctes.

Mais l'application de facturation doit s'intégrer aux deux applications pour obtenir les données des applications client et fournisseur afin de pouvoir relier les factures et gérer les recouvrements et les paiements dans les différentes situations.

![Applications couplées.](/docs/assets/business/apps-db-pt-acopladas.svg "Applications couplées.")

Pour garantir que les applications n'interfèrent pas avec les données sensibles les unes des autres, il est également recommandé d'utiliser des accès à la base de données distincts pour chaque application, et il est également possible de contrôler via la base de données leurs accès aux tables afin de garantir l'absence d'interférence indésirable.

Pour le reste, Netuno effectue le contrôle permettant de séparer ce qui appartient à une application ou à une autre, ainsi que ce qui est partagé entre elles.