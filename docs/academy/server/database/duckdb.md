---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introduction

DuckDB is an open-source analytical SQL database (OLAP), designed to run embedded in the application without a separate server. It is often described as the "SQLite for analytics" because it combines SQLite's deployment simplicity with a columnar and vectorized execution engine that is extremely fast for complex queries.

The main advantages are:

1. Quick and simple use without the need for installation and configuration.
2. High performance with a columnar architecture and vectorized execution engine.
3. Queries Parquet, CSV, and JSON files directly using SQL, without the need for preprocessing.
4. Portability for direct and quick integration of database files transferred between servers.
5. It can keep the entire database only in memory for fast processing of temporary data.

## Configuration

Netuno supports using DuckDB as the main database.

To use DuckDB, the database engine must be specified in the application configuration, using the `engine` parameter as `duckdb` or just `duck`.

### Files

See an example of how to configure DuckDB in the application:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mydb"
    }
  },
  ...
```

The database files will be placed inside the `dbs` folder within the application.

You can use another folder for the database with the `path` parameter:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mydb",
      "path": "/opt/dbs"
    }
  },
  ...
```

The database files are created inside the folder specified by `path`.

If `name` is not specified, then the path has the full path including the database name, for example:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mydb"
    }
  },
  ...
```

Alternatively, you can configure it with the JDBC URL; in this case, the exact location where the database files will be placed must be specified:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mydb",
    }
  },
  ...
```

### Memory

For an in-memory-only database:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mydb",
      "memory": true
    }
  },
  ...
```

Thus, no file on disk will be used.  

Alternatively, you can configure it with the JDBC URL:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mydb",
    }
  },
  ...
```

## Conclusion

In summary, DuckDB is a powerful tool for performing data analysis locally. It does not replace a robust database server, but it makes local analysis much more agile and cheaper.

DuckDB should be avoided:

1. When multiple applications use the same database.
2. For scalability, because it does not allow distributed processing across multiple servers.
3. At high rates of continuous writes, because it is not optimized for massive data ingestion.

For performing massive queries locally at high speed, DuckDB is an excellent option, and its integration into the Netuno platform is very simple and versatile.