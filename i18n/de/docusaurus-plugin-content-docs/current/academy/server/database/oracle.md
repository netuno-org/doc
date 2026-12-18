---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle-Konfiguration in Docker

Mit installiertem Docker können Sie Oracle Database Free in einem Container ausführen. Es gibt zwei Möglichkeiten: mit einem einzigen `docker run`-Befehl oder mit einer `docker-compose.yml`-Datei.

#### Option 1: Docker run

Führen Sie den folgenden Befehl aus, um das Oracle-Image herunterzuladen und den Container zu starten:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=geheim123 container-registry.oracle.com/database/free
```

- `--name oracle-free` ist der Name des Containers.
- `-p 1521:1521` stellt den Standardport von Oracle auf Ihrem Rechner bereit.
- `-e ORACLE_PWD=geheim123` setzt das Passwort des Administrators `sys`.

#### Option 2: Docker Compose

Erstellen Sie eine Datei `docker-compose.yml` mit folgendem Inhalt:

```yaml
services:
  oracle-free:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-free
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: geheim123
    volumes:
      - oracle-data:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-data:
```

Das Volume `oracle-data` speichert die Datenbankdateien, sodass Ihre Daten nicht verloren gehen, wenn der Container entfernt wird.

Starten Sie dann den Container:

```shell
docker compose up -d
```

#### Prüfen, ob Oracle bereit ist

Der erste Start kann einige Minuten dauern. Verfolgen Sie die Container-Logs:

```shell
docker logs -f oracle-free
```

Wenn die Meldung `DATABASE IS READY TO USE!` erscheint, ist Oracle bereit.

## Einen Benutzer für Netuno erstellen

Netuno benötigt einen eigenen Datenbankbenutzer, um sich mit Oracle zu verbinden. In Oracle sind ein Benutzer und sein Schema dasselbe, daher gehören die von Netuno erstellten Tabellen zu diesem Benutzer.

#### 1. Als Administrator mit der Datenbank verbinden

Öffnen Sie SQL\*Plus innerhalb des Containers, angemeldet als Benutzer `sys` mit dem in `ORACLE_PWD` festgelegten Passwort:

```shell
docker exec -it oracle-free sqlplus sys/geheim123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` ist der Name des Containers.
- `sys/geheim123` sind der Administratorbenutzer und sein Passwort.
- `//localhost:1521/FREEPDB1` verbindet mit `FREEPDB1`, der pluggable Datenbank (PDB), die in Oracle Database Free einsatzbereit enthalten ist.
- `as sysdba` öffnet die Sitzung mit Administratorrechten.

#### 2. Die pluggable Datenbank auswählen

Stellen Sie sicher, dass die Sitzung innerhalb von `FREEPDB1` arbeitet, damit der Benutzer dort und nicht im Root-Container (`CDB$ROOT`) erstellt wird:

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Da die obige Verbindung bereits auf `FREEPDB1` zeigt, bestätigt dieser Befehl dies nur, ist aber erforderlich, wenn Sie sich ohne Angabe der PDB verbunden haben.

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

- `CREATE SESSION` erlaubt dem Benutzer, sich mit der Datenbank zu verbinden.
- `CREATE TABLE` erlaubt dem Benutzer, Tabellen zu erstellen.
- `CREATE SEQUENCE` erlaubt dem Benutzer, Sequenzen zu erstellen, die zur Generierung der IDs verwendet werden.
- `CREATE VIEW` erlaubt dem Benutzer, Views zu erstellen.

#### 5. SQL\*Plus beenden

```sql
EXIT;
```

Der Benutzer `netuno` ist nun bereit, in der Konfiguration der Netuno-Anwendung verwendet zu werden.

## Eine neue Anwendung erstellen

Um eine neue Anwendung in Netuno mit Verbindung zu Oracle zu erstellen, folgen Sie den normalen Schritten zum Erstellen einer neuen Anwendung in Netuno und wählen Sie die Datenbank-Engine *oracle*.

Gehen Sie also wie im Tutorial beschrieben vor:

Nach der Auswahl der Oracle-Datenbank-Engine werden die Daten für die Verbindung zur Oracle-Datenbank abgefragt.

## Die Anwendungskonfiguration ändern

Damit eine Anwendung mit Oracle arbeiten und Oracle somit als Hauptdatenbank der Anwendung verwenden kann, ändern Sie die Umgebungseinstellungen in:

```
/web/app/DEINE_APP/config/_development.json
/web/app/DEINE_APP/config/_production.json
/web/app/DEINE_APP/config/_DEINE_UMGEBUNG.json
```

Die Konfiguration sollte wie folgt vorgenommen werden:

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

Wenn Sie sich als alternative und nicht als Hauptdatenbank verbinden möchten, ändern Sie _"default"_ in den gewünschten Namen für diese Verbindung.