---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Wprowadzenie

DuckDB to analityczna baza danych SQL (OLAP) o otwartym kodzie źródłowym, zaprojektowana do działania wbudowanego w aplikację bez
osobnego serwera. Często jest opisywana jako „SQLite do analiz”, ponieważ łączy prostotę
wdrożenia SQLite z kolumnowym i wektoryzowanym silnikiem wykonawczym, niezwykle szybkim w złożonych zapytaniach.

Główne zalety to:

1. Szybkie i proste użycie bez konieczności instalacji i konfiguracji.
2. Wysoka wydajność dzięki architekturze kolumnowej i wektoryzowanemu silnikowi wykonawczemu.
3. Bezpośrednie zapytania do plików Parquet, CSV i JSON za pomocą SQL, bez konieczności wstępnego przetwarzania.
4. Przenośność do bezpośredniej i szybkiej integracji plików bazy danych przenoszonych między serwerami.
5. Cała baza danych może znajdować się tylko w pamięci, co pozwala na szybkie przetwarzanie danych tymczasowych.

## Konfiguracja

Netuno obsługuje używanie DuckDB jako głównej bazy danych.

Aby użyć DuckDB, należy określić silnik bazy danych w konfiguracji aplikacji, parametr
`engine`, jako `duckdb` lub tylko `duck`.

### Pliki

Zobacz przykład konfiguracji DuckDB w aplikacji:

```json title="config/_AMBIENTE.json"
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

Możesz użyć innego folderu dla bazy danych za pomocą parametru `path`:

```json title="config/_AMBIENTE.json"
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

Pliki bazy danych są tworzone wewnątrz folderu określonego przez `path`.

Jeśli parametr `name` nie jest ustawiony, wówczas `path` zawiera pełną ścieżkę wraz z nazwą bazy danych,
na przykład:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mojabaza"
    }
  },
  ...
```

Alternatywnie możesz skonfigurować za pomocą URL JDBC; wtedy trzeba określić dokładne miejsce, w którym zostaną umieszczone pliki bazy danych:

```json title="config/_AMBIENTE.json"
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

```json title="config/_AMBIENTE.json"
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

```json title="config/_AMBIENTE.json"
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

Podsumowując, DuckDB to potężne narzędzie do lokalnej analizy danych. Nie zastępuje
solidnego serwera bazy danych, ale sprawia, że lokalna analiza jest znacznie szybsza i tańsza.

DuckDB należy unikać:

1. Gdy wiele aplikacji używa tej samej bazy danych.
2. Ze względu na skalowalność, ponieważ nie pozwala na przetwarzanie rozproszone na wielu serwerach.
3. Przy wysokich wskaźnikach ciągłego zapisu, ponieważ nie jest zoptymalizowany do masowego wprowadzania danych.

Do wykonywania masowych zapytań lokalnie z dużą prędkością DuckDB jest doskonałą opcją, a jego integracja z
platformą Netuno jest bardzo prosta i wszechstronna.