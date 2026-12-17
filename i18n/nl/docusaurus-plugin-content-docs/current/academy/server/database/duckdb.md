---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Inleiding

DuckDB is een opensource analytische SQL-database (OLAP), ontworpen om ingebed in de applicatie te draaien zonder een afzonderlijke server. Het wordt vaak beschreven als de "SQLite voor analyses", omdat het de eenvoud van SQLite-implementatie combineert met een extreem snelle kolomgeoriënteerde en gevectoriseerde uitvoeringsengine voor complexe query's.

De belangrijkste voordelen zijn:

1. Snel en eenvoudig gebruik zonder de noodzaak van installatie en configuratie.
2. Hoge prestaties met een kolomgeoriënteerde architectuur en een gevectoriseerde uitvoeringsengine.
3. Directe query's op Parquet-, CSV- en JSON-bestanden met SQL, zonder voorverwerking.
4. Portabiliteit voor directe en snelle integratie van databasebestanden die tussen servers worden overgedragen.
5. De volledige database kan alleen in het geheugen staan voor snelle verwerking van tijdelijke gegevens.

## Configuratie

Netuno ondersteunt het gebruik van DuckDB als primaire database.

Om DuckDB te gebruiken, moet de database-engine in de applicatieconfiguratie worden opgegeven via de parameter
`engine`, zoals `duckdb` of alleen `duck`.

### Bestanden

Zie het voorbeeld van hoe DuckDB in de applicatie wordt geconfigureerd:

```json title="config/_OMGEVING.json"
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

Je kunt een andere map voor de database gebruiken door de parameter `path` te configureren:

```json title="config/_OMGEVING.json"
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

Als `name` niet is opgegeven, bevat het pad het volledige pad inclusief de databasenaam, bijvoorbeeld:

```json title="config/_OMGEVING.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mijndb"
    }
  },
  ...
```

Als alternatief kun je het configureren met de JDBC-URL; op deze manier moet de exacte locatie waar de databasebestanden worden geplaatst, worden opgegeven:

```json title="config/_OMGEVING.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mijndb"
    }
  },
  ...
```

### Geheugen

Voor databases die alleen in het geheugen staan:

```json title="config/_OMGEVING.json"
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

Er worden dus geen bestanden op schijf gebruikt.

Als alternatief kun je het configureren met de JDBC-URL:

```json title="config/_OMGEVING.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mijndb"
    }
  },
  ...
```

## Conclusie

Samenvattend is DuckDB een krachtige tool voor het lokaal uitvoeren van data-analyse. Het vervangt geen robuuste databaseserver, maar maakt lokale analyse veel sneller en goedkoper.

DuckDB moet worden vermeden:

1. Wanneer meerdere applicaties dezelfde database gebruiken.
2. Voor schaalbaarheid, omdat het geen gedistribueerde verwerking over meerdere servers ondersteunt.
3. Bij continu hoge schrijfsnelheden, omdat het niet is geoptimaliseerd voor grootschalige data-injectie.

Voor grootschalige query's lokaal met hoge snelheid is DuckDB een uitstekende optie, en de integratie ervan in het Netuno-platform is zeer eenvoudig en veelzijdig.