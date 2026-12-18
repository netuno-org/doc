---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introduction

DuckDB est une base de données SQL analytique (OLAP) open source, conçue pour fonctionner intégrée à l'application sans
serveur séparé. Il est souvent décrit comme le « SQLite de l'analyse », car il combine la simplicité de
déploiement de SQLite avec un moteur d'exécution colonnaire et vectorisé, extrêmement rapide pour les requêtes complexes.

Les principaux avantages sont :

1. Utilisation rapide et simple sans nécessité d'installation et de configuration.
2. Hautes performances avec une architecture colonnaire et un moteur d'exécution vectorisé.
3. Interroge directement les fichiers Parquet, CSV et JSON avec SQL, sans prétraitement.
4. Portabilité pour une intégration directe et rapide des fichiers de base de données transférés entre serveurs.
5. Permet de garder toute la base de données uniquement en mémoire pour un traitement rapide des données temporaires.

## Configuration

Netuno prend en charge l'utilisation de DuckDB comme base de données principale.

Pour utiliser DuckDB, le moteur de base de données doit être spécifié dans la configuration de l'application, avec le paramètre
`engine`, comme `duckdb` ou simplement `duck`.

### Fichiers

Voir l'exemple de configuration de DuckDB dans l'application :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mabdd"
    }
  },
  ...
```

Les fichiers de la base de données seront placés dans le dossier `dbs` de l'application.

Vous pouvez utiliser un autre dossier pour la base de données avec le paramètre `path` :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mabdd",
      "path": "/opt/dbs"
    }
  },
  ...
```

Les fichiers de la base de données sont créés dans le dossier spécifié par `path`.

Si `name` n'est pas paramétré, alors le path contient le chemin complet incluant le nom de la base de données,
par exemple :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mabdd"
    }
  },
  ...
```

Alternativement, vous pouvez configurer avec l'URL JDBC ; de cette façon, l'emplacement exact où les fichiers de la base de données
seront placés doit être spécifié :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mabdd",
    }
  },
  ...
```

### Mémoire

Pour une base de données uniquement en mémoire :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mabdd",
      "memory": true
    }
  },
  ...
```

Ainsi, aucun fichier sur disque ne sera utilisé.

Alternativement, vous pouvez configurer avec l'URL JDBC :

```json title="config/_ENVIRONNEMENT.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mabdd",
    }
  },
  ...
```

## Conclusion

En résumé, DuckDB est un outil puissant pour l'analyse de données localement. Il ne remplace pas un
serveur de base de données robuste, mais rend l'analyse locale beaucoup plus agile et moins coûteuse.

DuckDB doit être évité :

1. Lorsque plusieurs applications utilisent la même base de données.
2. Pour l'évolutivité, car il ne permet pas le traitement distribué sur plusieurs serveurs.
3. À des taux d'écriture continue élevés, car il n'est pas optimisé pour l'injection massive de données.

Pour effectuer des requêtes massives localement à grande vitesse, DuckDB est une excellente option et son intégration dans
la plateforme Netuno est très simple et polyvalente.