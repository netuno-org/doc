---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Wprowadzenie

DuckDB to otwartoźródłowa analityczna baza danych SQL (OLAP), zaprojektowana do działania osadzonego w aplikacji bez
oddzielnego serwera. Często jest opisywana jako „SQLite dla analityki”, ponieważ łączy prostotę
wdrażania SQLite z niezwykle szybkim silnikiem wykonawczym kolumnowym i wektoryzowanym do złożonych zapytań.

Główne zalety to:

1. Szybkie i proste użycie bez konieczności instalacji i konfiguracji.
2. Wysoka wydajność dzięki architekturze kolumnowej i wektoryzowanemu silnikowi wykonawczemu.
3. Bezpośrednie zapytania do plików Parquet, CSV i JSON przy użyciu SQL, bez konieczności wstępnego przetwarzania.
4. Przenośność do bezpośredniej i szybkiej integracji plików bazy danych przenoszonych między serwerami.
5. Można mieć całą bazę danych tylko w pamięci do szybkiego przetwarzania danych tymczasowych.

## Konfiguracja

Netuno obsługuje używanie DuckDB jako głównej bazy danych.

Aby używać DuckDB, należy określić silnik bazy danych w konfiguracji aplikacji, parametr
`engine`, jako `duckdb` lub tylko `duck`.

### Pliki

Zobacz przykład konfiguracji DuckDB w aplikacji:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mojabaza"
    }
  },
  ...
```

Pliki bazy danych będą umieszczane w folderze `dbs` wewnątrz aplikacji.

Możesz użyć innego folderu dla bazy danych, konfigurując parametr `path`:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mojabaza",
      "path": "/opt/dbs"
    }
  },
  ...
```

Pliki bazy danych są tworzone w folderze określonym przez `path`.

Jeśli parametr `name` nie jest określony, wówczas `path` zawiera pełną ścieżkę wraz z nazwą bazy danych,
na przykład:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mojabaza"
    }
  },
  ...
```

Alternatywnie możesz skonfigurować to za pomocą adresu URL JDBC; w ten sposób należy określić dokładną lokalizację,
w której zostaną umieszczone pliki bazy danych:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mojabaza",
    }
  },
  ...
```

### Pamięć

Dla bazy danych tylko w pamięci:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mojabaza",
      "memory": true
    }
  },
  ...
```

W ten sposób żaden plik na dysku nie będzie używany.

Alternatywnie możesz skonfigurować za pomocą URL JDBC:

```json title="config/_ŚRODOWISKO.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mojabaza",
    }
  },
  ...
```

## Podsumowanie

Podsumowując, DuckDB to potężne narzędzie do lokalnej analizy danych. Nie zastępuje solidnego serwera bazy danych,
ale sprawia, że lokalna analiza jest znacznie szybsza i tańsza.

Należy unikać DuckDB:

1. Gdy wiele aplikacji korzysta z tej samej bazy danych.
2. Ze względu na skalowalność, ponieważ nie pozwala na przetwarzanie rozproszone na wielu serwerach.
3. Przy wysokim ciągłym tempie zapisu, ponieważ nie jest zoptymalizowany do masowego wstawiania danych.

Do wykonywania masowych zapytań lokalnie z dużą szybkością DuckDB jest doskonałą opcją, a jego integracja z
platformą Netuno jest bardzo prosta i wszechstronna.