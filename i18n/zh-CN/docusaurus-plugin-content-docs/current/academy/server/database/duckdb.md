---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## 简介

DuckDB 是一个开源的 SQL 分析型（OLAP）数据库，专为嵌入应用程序中运行而设计，无需单独的服务器。它通常被描述为“分析领域的 SQLite”，因为它将 SQLite 的部署简便性与极速的列式、向量化执行引擎相结合，非常适合复杂查询。

主要优势如下：

1. 使用快速简单，无需安装和配置。
2. 采用列式架构和向量化执行引擎，性能高。
3. 可以直接用 SQL 查询 Parquet、CSV 和 JSON 文件，无需预处理。
4. 可移植性强，可以快速直接地集成在服务器之间传输的数据库文件。
5. 可以将整个数据库仅放在内存中，以便快速处理临时数据。

## 配置

Netuno 支持将 DuckDB 用作主数据库。

要使用 DuckDB，必须在应用程序配置中指定数据库引擎，即 `engine` 参数，例如 `duckdb` 或仅 `duck`。

### 文件

请参见在应用程序中配置 DuckDB 的示例：

```json title="config/_环境.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "我的数据库"
    }
  },
  ...
```

数据库文件将放在应用程序内的 `dbs` 文件夹中。

可以通过配置 `path` 使用其他文件夹来存放数据库：

```json title="config/_环境.json"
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

数据库文件将创建在 `path` 指定的文件夹内。

如果没有配置 `name`，那么 path 就是包含数据库名称的完整路径，例如：

```json title="config/_环境.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/我的数据库"
    }
  },
  ...
```

或者，也可以使用 JDBC URL 进行配置，这种方式需要指定数据库文件将存放的确切位置：

```json title="config/_环境.json"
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

```json title="config/_环境.json"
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

这样，不会使用任何磁盘文件。

或者，也可以使用 JDBC URL 进行配置：

```json title="config/_环境.json"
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

总之，DuckDB 是在本地进行数据分析的强大工具。它不能替代稳健的数据库服务器，但可以让本地分析变得更快捷、成本更低。

应避免在以下情况使用 DuckDB：

1. 多个应用程序使用同一个数据库时。
2. 需要考虑可扩展性时，因为它不支持在多台服务器上进行分布式处理。
3. 连续写入量很高时，因为它并未针对海量数据注入进行优化。

要在本地高速执行大规模查询，DuckDB 是一个极佳的选择，它集成到 Netuno 平台非常简单且灵活。