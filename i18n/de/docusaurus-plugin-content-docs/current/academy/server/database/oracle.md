---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle in Docker konfigurieren

Mit installiertem Docker ist es möglich, Oracle Database Free in einem Container auszuführen. Es gibt zwei Möglichkeiten: mit einem einzigen Befehl `docker run` oder mit einer Datei `docker-compose.yml`.

#### Option 1: Docker run

Führen Sie den folgenden Befehl aus, um das Oracle-Image herunterzuladen und den Container zu starten:

```shell
docker run -d --name oracle-frei -p 1521:1521 -e ORACLE_PWD=geheim123 container-registry.oracle.com/database/free
```

- `--name oracle-frei` ist der Name des Containers.
- `-p 1521:1521` macht den Standardport von Oracle auf Ihrem Rechner verfügbar.
- `-e ORACLE_PWD=geheim123` legt das Passwort des Administratorbenutzers `sys` fest.

#### Option 2: Docker Compose

Erstellen Sie eine Datei `docker-compose.yml` mit folgendem Inhalt:

```yaml
services:
  oracle-frei:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-frei
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: geheim123
    volumes:
      - oracle-daten:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-daten:
```

Das Volume `oracle-daten` speichert die Datenbankdateien, sodass die Daten nicht verloren gehen, wenn der Container entfernt wird.

Starten Sie anschließend den Container:

```shell
docker compose up -d
```

#### Prüfen, ob Oracle bereit ist

Der erste Start kann einige Minuten dauern. Verfolgen Sie die Logs des Containers:

```shell
docker logs -f oracle-frei
```

Sobald die Meldung `DATABASE IS READY TO USE!` erscheint, ist Oracle bereit.

## Einen Benutzer für Netuno erstellen

Netuno benötigt seinen eigenen Benutzer in der Datenbank, um sich mit Oracle zu verbinden. In Oracle sind ein Benutzer und sein Schema dasselbe, daher gehören die von Netuno erstellten Tabellen zu diesem Benutzer.

#### 1. Als Administrator mit der Datenbank verbinden

Öffnen Sie SQL\*Plus innerhalb des Containers, authentifiziert mit dem Benutzer `sys` und dem in `ORACLE_PWD` festgelegten Passwort:

```shell
docker exec -it oracle-frei sqlplus sys/geheim123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-frei` ist der Name des Containers.
- `sys/geheim123` sind der Administratorbenutzer und sein Passwort.
- `//localhost:1521/FREEPDB1` verbindet mit `FREEPDB1`, der Pluggable-Datenbank (PDB), die in Oracle Database Free bereits einsatzbereit ist.
- `as sysdba` öffnet die Sitzung mit Administratorrechten.

#### 2. Die Pluggable-Datenbank auswählen

Stellen Sie sicher, dass die Sitzung innerhalb von `FREEPDB1` arbeitet, damit der Benutzer dort und nicht im Root-Container (`CDB$ROOT`) erstellt wird:

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Da die obige Verbindung bereits auf `FREEPDB1` zeigt, bestätigt dieser Befehl dies nur; er ist jedoch obligatorisch, wenn Sie sich ohne Angabe der PDB verbunden haben.

#### 3. Den Benutzer erstellen

Erstellen Sie den Benutzer `netuno` mit seinem Passwort und erlauben Sie ihm, Speicherplatz im Tablespace `users` zu verwenden, in dem seine Tabellen gespeichert werden:

```sql
CREATE USER netuno IDENTIFIED BY "geheim123" QUOTA UNLIMITED ON users;
```

#### 4. Die Berechtigungen erteilen

Geben Sie dem Benutzer die erforderlichen Berechtigungen, damit Netuno sich verbinden und seine eigene Struktur verwalten kann:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` ermöglicht dem Benutzer, sich mit der Datenbank zu verbinden.
- `CREATE TABLE` ermöglicht dem Benutzer, Tabellen zu erstellen.
- `CREATE SEQUENCE` ermöglicht dem Benutzer, Sequenzen zu erstellen, die zum Generieren der IDs verwendet werden.
- `CREATE VIEW` ermöglicht dem Benutzer, Views zu erstellen.

#### 5. SQL\*Plus beenden

```sql
EXIT;
```

Der Benutzer `netuno` ist jetzt bereit, in der Konfiguration der Netuno-Anwendung verwendet zu werden.

## Eine neue Anwendung erstellen

Um eine neue Anwendung in Netuno zu erstellen, die mit Oracle verbunden ist, folgen Sie den normalen Schritten zur Erstellung einer neuen Anwendung in Netuno und wählen Sie die Datenbank-Engine *oracle*.

Befolgen Sie daher die Schritte des Tutorials:

Nach Auswahl der Datenbank-Engine Oracle werden die Daten für die Verbindung zur Oracle-Datenbank abgefragt.

## Konfiguration von Anwendungen ändern

Damit eine Anwendung mit Oracle arbeiten und Oracle als Hauptdatenbank der Anwendung verwenden kann, ändern Sie die Umgebungskonfigurationen in:

```
/web/app/IHRE_APP/config/_development.json
/web/app/IHRE_APP/config/_production.json
/web/app/IHRE_APP/config/_IHRE_UMGEBUNG.json
```

Die Konfiguration sollte wie folgt aussehen:

```
    ...
    "db": {
        "default": {
            "password": "geheim123",
            "engine": "oracle",
            "host": "localhost",
            "name": "FREEPDB1",
            "username": "netuno",
            "port": "1521"
        },
        ...
    },
    ...
```

Wenn Sie statt der Hauptdatenbank eine alternative Datenbank verbinden möchten, ersetzen Sie _"default"_ durch den gewünschten Namen für diese Verbindung.