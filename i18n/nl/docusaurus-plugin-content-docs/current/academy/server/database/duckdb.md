---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Inleiding

DuckDB is een open-source analytische SQL-database (OLAP), ontworpen om ingebed in de applicatie te draaien zonder 
aparte server. Het wordt vaak beschreven als de "SQLite voor analyses", omdat het de eenvoud van 
implementatie van SQLite combineert met een kolomgebaseerde en gevectoriseerde uitvoeringsengine, extreem snel voor complexe query's.

De belangrijkste voordelen zijn:

1. Snel en eenvoudig gebruik zonder installatie en configuratie.
2. Hoge prestaties met een kolomarchitectuur en een gevectoriseerde uitvoeringsengine.
3. Voert directe query's uit op Parquet-, CSV- en JSON-bestanden met SQL, zonder voorbewerking.
4. Portabiliteit voor directe en snelle integratie van databasebestanden die tussen servers worden overgedragen.
5. Kan de hele database alleen in het geheugen houden voor snelle verwerking van tijdelijke gegevens.

## Configuratie

Netuno ondersteunt het gebruik van DuckDB als primaire database.

Om DuckDB te gebruiken, moet de database-engine in de applicatieconfiguratie worden opgegeven, de parameter
`engine`, als `duckdb` of alleen `duck`.

### Bestanden

Zie het voorbeeld van hoe u DuckDB in de applicatie configureert:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mijndb"
    }
  },
  ...
```

De databasebestanden worden in de map `dbs` binnen de applicatie geplaatst.

U kunt een andere map voor de database gebruiken met de parameter `path`:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mijndb",
      "path": "/opt/dbs"
    }
  },
  ...
```

De databasebestanden worden aangemaakt in de map die door `path` is opgegeven.

Als `name` niet is ingesteld, bevat het pad het volledige pad inclusief de databasenaam, 
bijvoorbeeld:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mijndb"
    }
  },
  ...
```

Als alternatief kunt u configureren met de JDBC-URL; in dat geval moet de exacte locatie waar de databasebestanden 
worden geplaatst, worden opgegeven:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mijndb",
    }
  },
  ...
```

### Geheugen

Voor een database die alleen in het geheugen staat:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mijndb",
      "memory": true
    }
  },
  ...
```

Zo wordt er geen bestand op schijf gebruikt.

Als alternatief kunt u configureren met de JDBC-URL:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mijndb",
    }
  },
  ...
```

## Conclusie

Samengevat is DuckDB een krachtig hulpmiddel voor lokale data-analyse. Het vervangt geen 
robuuste databaseserver, maar maakt lokale analyse veel sneller en goedkoper.

DuckDB moet worden vermeden:

1. Wanneer meerdere applicaties dezelfde database gebruiken.
2. Voor schaalbaarheid, omdat het geen gedistribueerde verwerking over meerdere servers ondersteunt.
3. Bij hoge continue schrijfsnelheden, omdat het niet is geoptimaliseerd voor massale data-invoer.

Voor snelle, grootschalige lokale query's is DuckDB een uitstekende keuze en de integratie in het
Netuno-platform is heel eenvoudig en veelzijdig.