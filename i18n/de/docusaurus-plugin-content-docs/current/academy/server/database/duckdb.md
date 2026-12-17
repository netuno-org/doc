---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Einführung

DuckDB ist eine Open-Source-analytische SQL-Datenbank (OLAP), die dafür entwickelt wurde, eingebettet in der Anwendung ohne separaten Server zu laufen. Sie wird häufig als das „SQLite für Analysen“ beschrieben, denn sie kombiniert die einfache Bereitstellung von SQLite mit einer spaltenorientierten und vektorisierten Ausführungsengine, die für komplexe Abfragen extrem schnell ist.

Die wichtigsten Vorteile sind:

1. Schnelle und einfache Nutzung ohne Installation und Konfiguration.
2. Hohe Leistung durch spaltenorientierte Architektur und vektorisierte Ausführungsengine.
3. Direkte Abfrage von Parquet-, CSV- und JSON-Dateien mit SQL, ohne Vorverarbeitung.
4. Portabilität für die direkte und schnelle Integration von zwischen Servern übertragenen Datenbankdateien.
5. Die gesamte Datenbank kann nur im Speicher gehalten werden, um temporäre Daten schnell zu verarbeiten.

## Konfiguration

Netuno unterstützt die Verwendung von DuckDB als Hauptdatenbank.

Um DuckDB zu verwenden, muss der Datenbankmotor in der Anwendungskonfiguration angegeben werden, der Parameter
`engine`, als `duckdb` oder nur `duck`.

### Dateien

Siehe das Beispiel, wie DuckDB in der Anwendung konfiguriert wird:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "meinedb"
    }
  },
  ...
```

Die Dateien der Datenbank werden im Ordner `dbs` innerhalb der Anwendung abgelegt.

Sie können einen anderen Ordner für die Datenbank mit dem Parameter `path` verwenden:

```json title="config/_AMBIENTE.json"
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

Wenn `name` nicht parametrisiert ist, enthält der Pfad den vollständigen Pfad einschließlich des Datenbanknamens,
zum Beispiel:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/meinedb"
    }
  },
  ...
```

Alternativ können Sie mit der JDBC-URL konfigurieren; in diesem Fall muss der genaue Ort angegeben werden, an dem die Datenbankdateien
abgelegt werden:

```json title="config/_AMBIENTE.json"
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

Für eine reine In-Memory-Datenbank:

```json title="config/_AMBIENTE.json"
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

Somit wird keine Datei auf der Festplatte verwendet.

Alternativ können Sie mit der JDBC-URL konfigurieren:

```json title="config/_AMBIENTE.json"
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

Zusammenfassend ist DuckDB ein leistungsstarkes Werkzeug für lokale Datenanalyse. Es ersetzt keinen
robusten Datenbankserver, macht aber lokale Analysen deutlich agiler und kostengünstiger.

DuckDB sollte vermieden werden:

1. Wenn mehrere Anwendungen dieselbe Datenbank verwenden.
2. Für Skalierbarkeit, weil kein verteiltes Verarbeiten auf mehreren Servern möglich ist.
3. Bei hohen kontinuierlichen Schreibraten, da es nicht für massives Einfügen von Daten optimiert ist.

Für massive lokale Abfragen mit hoher Geschwindigkeit ist DuckDB eine ausgezeichnete Option, und seine Integration in
die Netuno-Plattform ist sehr einfach und vielseitig.