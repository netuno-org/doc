---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## 소개

DuckDB는 별도의 서버 없이 애플리케이션에 임베디드되어 실행되도록 설계된 오픈 소스 분석용 SQL(OLAP) 데이터베이스입니다. SQLite의 간단한 배포 방식과 복잡한 쿼리에 매우 빠른 컬럼형 및 벡터화 실행 엔진을 결합했기 때문에 종종 "분석을 위한 SQLite"라고 설명됩니다.

주요 장점은 다음과 같습니다.

1. 설치 및 구성 없이 빠르고 간단하게 사용할 수 있습니다.
2. 컬럼형 아키텍처와 벡터화 실행 엔진으로 높은 성능을 제공합니다.
3. 사전 처리 없이 SQL로 Parquet, CSV, JSON 파일을 직접 조회할 수 있습니다.
4. 서버 간에 전송된 데이터베이스 파일을 직접 빠르게 통합할 수 있는 이식성을 제공합니다.
5. 전체 데이터베이스를 메모리에만 두어 임시 데이터를 빠르게 처리할 수 있습니다.

## 구성

Netuno는 DuckDB를 기본 데이터베이스로 사용하는 것을 지원합니다.

DuckDB를 사용하려면 애플리케이션 구성에서 데이터베이스 엔진을 지정해야 하며, `engine` 매개변수를 `duckdb` 또는 `duck`로 설정합니다.

### 파일

애플리케이션에서 DuckDB를 구성하는 예는 다음과 같습니다.

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "naedb"
    }
  },
  ...
```

데이터베이스 파일은 애플리케이션 내의 `dbs` 폴더에 배치됩니다.

`path` 매개변수를 사용하여 데이터베이스에 다른 폴더를 사용할 수 있습니다.

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "naedb",
      "path": "/opt/dbs"
    }
  },
  ...
```

데이터베이스 파일은 `path`로 지정된 폴더 내에 생성됩니다.

`name`을 지정하지 않으면 경로에 데이터베이스 이름을 포함한 전체 경로가 포함됩니다. 예:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/naedb"
    }
  },
  ...
```

또는 JDBC URL로 구성할 수 있으며, 이 경우 데이터베이스 파일이 배치될 정확한 위치를 지정해야 합니다.

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/naedb",
    }
  },
  ...
```

### 메모리

메모리에만 있는 데이터베이스의 경우:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "naedb",
      "memory": true
    }
  },
  ...
```

따라서 디스크에 파일이 사용되지 않습니다.

또는 JDBC URL로 구성할 수 있습니다.

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:naedb",
    }
  },
  ...
```

## 결론

요약하면, DuckDB는 로컬에서 데이터 분석을 수행하기 위한 강력한 도구입니다. 강력한 데이터베이스 서버를 대체하지는 않지만, 로컬 분석을 훨씬 더 빠르고 저렴하게 만듭니다.

DuckDB는 다음 경우에 피해야 합니다.

1. 여러 애플리케이션이 동일한 데이터베이스를 사용하는 경우.
2. 확장성이 필요한 경우: 여러 서버에 걸친 분산 처리를 허용하지 않습니다.
3. 지속적인 높은 쓰기 비율이 발생하는 경우: 대량 데이터 삽입에 최적화되어 있지 않습니다.

로컬에서 고속으로 대규모 쿼리를 수행하려면 DuckDB가 훌륭한 선택이며, Netuno 플랫폼과의 통합은 매우 간단하고 유연합니다.