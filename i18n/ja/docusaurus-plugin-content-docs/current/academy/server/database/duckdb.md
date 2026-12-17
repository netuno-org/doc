---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## はじめに

DuckDB はオープンソースの分析用 SQL データベース（OLAP）であり、別途サーバーを必要とせずアプリケーションに組み込んで実行できるように設計されています。「分析向けの SQLite」とよく表現され、SQLite のような導入の手軽さと、複雑なクエリに非常に高速な列指向・ベクトル化された実行エンジンを兼ね備えています。

主な利点は次のとおりです。

1. インストールや設定が不要で、迅速かつ簡単に利用できます。
2. 列指向アーキテクチャとベクトル化された実行エンジンによる高いパフォーマンスを備えています。
3. Parquet、CSV、JSON ファイルを前処理なしで SQL を使って直接クエリできます。
4. サーバー間で転送されたデータベースファイルを直接かつ迅速に統合できる移植性があります。
5. データベース全体をメモリ内のみに置くこともでき、一時データの高速処理に利用できます。

## 設定

Netuno は DuckDB をメインデータベースとして使用できます。

DuckDB を使用するには、アプリケーション設定でデータベースエンジンを指定します。`engine` パラメータには `duckdb` または `duck` のみを指定します。

### ファイル

アプリケーションで DuckDB を設定する例を次に示します。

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

データベースファイルはアプリケーション内の `dbs` フォルダに配置されます。

`path` パラメータを使用して、データベース用に別のフォルダを指定できます。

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

データベースファイルは `path` で指定されたフォルダ内に作成されます。

`name` が指定されていない場合、`path` にはデータベース名を含む完全なパスを指定します。例:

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

あるいは JDBC URL で設定することもできます。この場合、データベースファイルを配置する正確な場所を指定する必要があります。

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

### メモリ

データベースをメモリ内のみで使用する場合:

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

これにより、ディスク上のファイルは一切使用されません。

あるいは JDBC URL で設定することもできます。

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

## まとめ

まとめると、DuckDB はローカルでデータ分析を行うための強力なツールです。堅牢なデータベースサーバーを置き換えるものではありませんが、ローカル分析を大幅に迅速かつ低コストにします。

DuckDB は次の場合に避けるべきです。

1. 複数のアプリケーションが同じデータベースを使用する場合。
2. スケーラビリティが必要な場合。複数サーバーでの分散処理ができないためです。
3. 高い継続的書き込みレートが求められる場合。大量データの投入に最適化されていないためです。

ローカルで大量のクエリを高速に実行する場合、DuckDB は優れた選択肢であり、Netuno プラットフォームへの統合も非常にシンプルで柔軟です。