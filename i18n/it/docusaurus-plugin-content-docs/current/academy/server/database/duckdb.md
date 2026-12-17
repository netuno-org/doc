---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introduzione

DuckDB è un database SQL analitico (OLAP) open source, progettato per funzionare incorporato nell'applicazione senza 
un server separato. È spesso descritto come il "SQLite per l'analisi", poiché combina la semplicità di 
distribuzione di SQLite con un motore di esecuzione colonnare e vettorizzato, estremamente veloce per query complesse.

I principali vantaggi sono:

1. Utilizzo rapido e semplice senza la necessità di installazione e configurazione.
2. Alte prestazioni con architettura colonnare e motore di esecuzione vettorizzato.
3. Esegue query dirette su file Parquet, CSV e JSON usando SQL, senza la necessità di pre-elaborazione.
4. Portabilità per l'integrazione diretta e rapida di file del database trasferiti tra server.
5. Può avere l'intero database solo in memoria per l'elaborazione rapida di dati temporanei.

## Configurazione

Netuno supporta l'uso di DuckDB come database principale.

Per usare DuckDB deve essere specificato il motore del database nella configurazione dell'applicazione, la parametrizzazione
`engine`, come `duckdb` o solo `duck`.

### File

Vedi l'esempio di come configurare DuckDB nell'applicazione:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "miodb"
    }
  },
  ...
```

I file del database saranno inseriti nella cartella `dbs` all'interno dell'applicazione.

Puoi utilizzare un'altra cartella per il database con la parametrizzazione di `path`:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "miodb",
      "path": "/opt/dbs"
    }
  },
  ...
```

I file del database vengono creati nella cartella specificata da `path`.

Se `name` non è parametrizzato, allora il path contiene il percorso completo incluso il nome del database, 
ad esempio:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/miodb"
    }
  },
  ...
```

In alternativa, puoi configurare con l'URL JDBC, in questo modo, il luogo esatto dove saranno inseriti i file del database 
deve essere specificato:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/miodb",
    }
  },
  ...
```

### Memoria

Per database solo in memoria:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "miodb",
      "memory": true
    }
  },
  ...
```

Così, nessun file su disco sarà utilizzato.

In alternativa puoi configurare con l'URL JDBC:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:miodb",
    }
  },
  ...
```

## Conclusione

In sintesi, DuckDB è uno strumento potente per fare analisi dei dati localmente. Non sostituisce un 
server di database robusto, ma rende l'analisi locale molto più agile ed economica.

DuckDB deve essere evitato:

1. Quando più applicazioni utilizzano lo stesso database.
2. Per la scalabilità, perché non consente l'elaborazione distribuita su più server.
3. In caso di elevate frequenze di scrittura continua, poiché non è ottimizzato per l'inserimento massivo di dati.

Per eseguire query massive localmente ad alta velocità, DuckDB è un'ottima opzione e la sua integrazione nella
piattaforma Netuno è molto semplice e versatile.