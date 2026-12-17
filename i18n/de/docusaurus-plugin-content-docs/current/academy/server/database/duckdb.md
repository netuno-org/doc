---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Einleitung

DuckDB ist eine Open-Source-analytische SQL-Datenbank (OLAP), die dafür entwickelt wurde, in die Anwendung eingebettet ohne einen separaten Server zu laufen. Sie wird oft als „SQLite für Analysen“ beschrieben, da sie die einfache Bereitstellung von SQLite mit einer extrem schnellen spaltenbasierten und vektorisierten Ausführungs-Engine für komplexe Abfragen kombiniert.

Die wichtigsten Vorteile sind:

1. Schnelle und einfache Nutzung ohne Notwendigkeit von Installation und Konfiguration.
2. Hohe Leistung mit spaltenbasierter Architektur und vektorisierter Ausführungs-Engine.
3. Direkte Abfrage von Parquet-, CSV- und JSON-Dateien mit SQL, ohne Vorverarbeitung.
4. Portabilität für die direkte und schnelle Integration von Datenbankdateien, die zwischen Servern übertragen werden.
5. Die gesamte Datenbank kann für die schnelle Verarbeitung temporärer Daten ausschließlich im Speicher gehalten werden.

## Konfiguration

Netuno unterstützt die Verwendung von DuckDB als Hauptdatenbank.

Um DuckDB zu verwenden, muss die Datenbank-Engine in der Anwendungskonfiguration angegeben werden, mit dem Parameter `engine`, wie `duckdb` oder einfach `duck`.

### Dateien

Siehe das Beispiel, wie DuckDB in der Anwendung konfiguriert wird:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "meinedb"
    }
  },
  ...
```

Die Datenbankdateien werden im Ordner `dbs` innerhalb der Anwendung abgelegt.

Sie können einen anderen Ordner für die Datenbank verwenden, indem Sie den Parameter `path` konfigurieren:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "meinedb",
      "path": "/opt/dbs"
    }
  },
  ...
```

Die Datenbankdateien werden im durch `path` angegebenen Ordner erstellt.

Wenn `name` nicht angegeben ist, enthält der Pfad den vollständigen Pfad einschließlich des Datenbanknamens, zum Beispiel:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/meinedb"
    }
  },
  ...
```

Alternativ können Sie es mit der JDBC-URL konfigurieren; in diesem Fall muss der genaue Ort angegeben werden, an dem die Datenbankdateien abgelegt werden:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/meinedb",
    }
  },
  ...
```

### Speicher

Für reine In-Memory-Datenbanken:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "meinedb",
      "memory": true
    }
  },
  ...
```

Somit werden keine Dateien auf der Festplatte verwendet.

Alternativ können Sie es mit der JDBC-URL konfigurieren:

```json title="config/_UMGEBUNG.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:meinedb",
    }
  },
  ...
```

## Fazit

Zusammenfassend ist DuckDB ein leistungsstarkes Werkzeug für die lokale Datenanalyse. Es ersetzt keinen robusten Datenbankserver, macht aber die lokale Analyse viel schneller und kostengünstiger.

DuckDB sollte vermieden werden:

1. Wenn mehrere Anwendungen dieselbe Datenbank verwenden.
2. Für Skalierbarkeit, weil es keine verteilte Verarbeitung über mehrere Server ermöglicht.
3. Bei hohen kontinuierlichen Schreibraten, da es nicht für die massenhafte Dateneingabe optimiert ist.

Für massenhafte Abfragen lokal mit hoher Geschwindigkeit ist DuckDB eine ausgezeichnete Option, und seine Integration in die Netuno-Plattform ist sehr einfach und vielseitig.