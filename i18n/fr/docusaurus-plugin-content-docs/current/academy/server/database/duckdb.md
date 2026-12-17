---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introduction

DuckDB est une base de données SQL analytique (OLAP) open source, conçue pour fonctionner intégrée à l'application sans
serveur séparé. Elle est souvent décrite comme le « SQLite pour l'analyse », car elle combine la simplicité de
déploiement de SQLite avec un moteur d'exécution colonnaire et vectorisé, extrêmement rapide pour les requêtes complexes.

Les principaux avantages sont :

1. Utilisation rapide et simple, sans nécessité d'installation ni de configuration.
2. Hautes performances grâce à une architecture colonnaire et à un moteur d'exécution vectorisé.
3. Effectue des requêtes directes dans des fichiers Parquet, CSV et JSON avec SQL, sans nécessité de prétraitement.
4. Portabilité pour l'intégration directe et rapide de fichiers de base de données transférés entre serveurs.
5. Peut contenir toute la base de données uniquement en mémoire pour le traitement rapide de données temporaires.

## Configuration

Netuno prend en charge l'utilisation de DuckDB comme base de données principale.

Pour utiliser DuckDB, il faut spécifier le moteur de base de données dans la configuration de l'application, le paramètre
`engine`, comme `duckdb` ou simplement `duck`.

### Fichiers

Voir l'exemple de configuration de DuckDB dans l'application :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mabase"
    }
  },
  ...
```

Les fichiers de la base de données seront placés dans le dossier `dbs` à l'intérieur de l'application.

Vous pouvez utiliser un autre dossier pour la base de données avec le paramètre `path` :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mabase",
      "path": "/opt/dbs"
    }
  },
  ...
```

Les fichiers de la base de données sont créés dans le dossier spécifié par `path`.

Si le `name` n'est pas spécifié, alors le path contient le chemin complet incluant le nom de la base de données,
par exemple :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mabase"
    }
  },
  ...
```

Alternativement, vous pouvez configurer avec l'URL JDBC ; ainsi, l'emplacement exact où les fichiers de la base de données
seront placés doit être spécifié :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mabase",
    }
  },
  ...
```

### Mémoire

Pour une base de données uniquement en mémoire :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mabase",
      "memory": true
    }
  },
  ...
```

Ainsi, aucun fichier sur disque ne sera utilisé.

Alternativement, vous pouvez configurer avec l'URL JDBC :

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mabase",
    }
  },
  ...
```

## Conclusion

En résumé, DuckDB est un outil puissant pour effectuer l'analyse de données localement. Il ne remplace pas un
serveur de base de données robuste, mais rend l'analyse locale beaucoup plus agile et moins coûteuse.

DuckDB doit être évité :

1. Lorsque plusieurs applications utilisent la même base de données.
2. Pour l'évolutivité, car il ne permet pas le traitement distribué sur plusieurs serveurs.
3. À des taux d'écriture continue élevés, car il n'est pas optimisé pour l'injection massive de données.

Pour effectuer des requêtes massives localement à haute vitesse, DuckDB est une excellente option et son intégration dans la
plateforme Netuno est simple et polyvalente.