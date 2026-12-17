---
id: custom-urls
title: URLs personnalisées et hôtes
sidebar_label: URLs personnalisées et hôtes
---

## Introduction

Netuno permet de modifier les adresses par défaut, par exemple :

- L'adresse de l'interface d'administration, `admin`.
- L'adresse des fichiers publics, comme les images, CSS et JS, `public`.
- L'adresse des services de l'API REST, `services`.
- L'adresse du point de terminaison du protocole MCP, `mcp`.

## URLs

Naviguez dans l'application que vous développez jusqu'au fichier de configuration d'environnement. Dans cet exemple, nous utiliserons le fichier d'environnement de développement situé dans :

- 📂 `config/_development.json`

Vérifiez si la configuration d'URL n'existe pas déjà ; si elle n'existe pas, ajoutez à la fin du fichier de configuration (au format JSON) les paramètres de configuration d'URL, par exemple :

```json
{
    ...
    "url": {
        "admin": "/admin/",
        "public": "/public/",
        "services": "/api/",
        "mcp": "/mcp/"
    },
    ...
}
```

#### admin

Définit le préfixe de l'adresse URL de l'interface d'administration ; la valeur par défaut est simplement `/`.

#### public

Définit le préfixe de l'adresse URL des fichiers statiques publics tels que les images, les feuilles de style CSS et le code JavaScript ; la valeur par défaut est `/public`.

#### services

Définit l'adresse URL initiale des services web de l'API REST ; la valeur par défaut est `/services`.

#### mcp

Définit l'adresse URL initiale du point de terminaison web du protocole MCP ; la valeur par défaut est `/mcp`.

## Hôtes

Naviguez dans l'application que vous développez jusqu'au fichier de configuration d'environnement. Dans cet exemple, nous utiliserons le fichier d'environnement de développement situé dans :

- 📂 `config/_development.json`

Vérifiez si la configuration d'hôte (domaines) n'existe pas déjà ; si elle n'existe pas, ajoutez à la fin du fichier de configuration (au format JSON) les paramètres de configuration d'hôte, par exemple :

- S'il s'agit d'un seul hôte, utilisez une chaîne comme valeur :

```json
{
    ...
    "host": "mon-projet.com",
    ...
}
```

- Si vous avez plusieurs hôtes, utilisez un tableau de chaînes comme valeur :

```json
{
    ...
    "host": [
        "mon-projet.com",
        "www.mon-projet.com"
    ],
    ...
}
```

Cela définit les hôtes/domaines globaux de l'application ; toute requête avec l'un de ces hôtes qui arrive à Netuno sera traitée par l'application.

Vous pouvez également définir des hôtes/domaines spécifiques pour chaque type de serveur de services globaux fourni par Netuno, par exemple :

```json
{
    ...
    "host": {
        "admin": "admin.mon-projet.com",
        "services": ["api.mon-projet.com", "services.mon-projet.com"],
        "mcp": "mcp.mon-projet.com"
    },
    ...
}
```

S'il s'agit d'un seul hôte/domaine, utilisez une valeur de type chaîne ; s'il s'agit de plusieurs hôtes/domaines, utilisez un tableau de chaînes ; les deux sont pris en charge.

#### admin

Définit l'adresse de domaine ou l'hôte de l'adresse de l'interface d'administration.

#### services

Définit l'adresse de domaine ou l'hôte de l'adresse des services web de l'API REST.

#### mcp

Définit l'adresse de domaine ou l'hôte de l'adresse du point de terminaison du protocole MCP.

## Conclusion

La personnalisation des URL est importante, tant pour les rendre plus intuitives que pour pouvoir les rendre plus complexes et renforcer la sécurité.

Et l'association de l'application avec des hôtes ou domaines spécifiques permet d'améliorer la gestion des accès et la mise à disposition.

Par exemple, dans l'adresse d'administration, il est possible de placer un préfixe composé d'une séquence de caractères aléatoires ; ainsi, seul celui qui la connaît par cœur pourra accéder à l'adresse d'accès, ce qui complique l'accès et évite les attaques.