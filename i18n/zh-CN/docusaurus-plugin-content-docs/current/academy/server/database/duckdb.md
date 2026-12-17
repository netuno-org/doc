---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## 简介

DuckDB 是一个开源的分析型 SQL 数据库（OLAP），设计为嵌入式运行在应用中，无需独立的服务器。它常被称为“分析领域的 SQLite”，因为它将 SQLite 部署简单的特性与列式、向量化执行引擎结合在一起，非常适合复杂查询，速度极快。

主要优势包括：

1. 使用快速简单，无需安装和配置。
2. 采用列式架构和向量化执行引擎，性能高。
3. 使用 SQL 直接查询 Parquet、CSV 和 JSON 文件，无需预处理。
4. 可移植性强，便于在服务器之间传输的数据库文件直接快速集成。
5. 可以将整个数据库仅保存在内存中，以快速处理临时数据。

## 配置

Netuno 支持将 DuckDB 作为主数据库使用。

要使用 DuckDB，必须在应用配置中指定数据库引擎，即参数
`engine`，设置为 `duckdb` 或仅 `duck`。

### 文件

请参阅在应用中配置 DuckDB 的示例：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "我的数据库"
    }
  },
  ...
```

数据库文件将被放置在应用内的 `dbs` 文件夹中。

也可以通过参数 `path` 使用其他文件夹存放数据库：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "我的数据库",
      "path": "/opt/dbs"
    }
  },
  ...
```

数据库文件将在 `path` 指定的文件夹内创建。

如果未配置 `name`，那么 path 需要包含完整路径，包括数据库名称，
例如：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/我的数据库"
    }
  },
  ...
```

或者，可以使用 JDBC URL 进行配置，此时需要明确指定数据库文件的具体存放位置：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/我的数据库",
    }
  },
  ...
```

### 内存

对于仅使用内存的数据库：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "我的数据库",
      "memory": true
    }
  },
  ...
```

这样就不会使用任何磁盘文件。

或者，可以使用 JDBC URL 进行配置：

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:我的数据库",
    }
  },
  ...
```

## 结论

总之，DuckDB 是在本地进行数据分析的强大工具。它不能替代健壮的数据库服务器，但能让本地分析变得更加敏捷和低成本。

应避免在以下情况使用 DuckDB：

1. 多个应用使用同一个数据库时。
2. 需要可扩展性时，因为它不支持在多台服务器上进行分布式处理。
3. 持续高写入速率时，因为它未针对大规模数据写入进行优化。

如果要在本地以高速执行大规模查询，DuckDB 是一个极佳的选择，并且它在 Netuno 平台中的集成非常简单且灵活。