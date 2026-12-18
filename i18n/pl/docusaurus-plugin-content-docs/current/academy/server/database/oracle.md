---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Konfiguracja Oracle w Dockerze

Po zainstalowaniu Dockera można uruchomić Oracle Database Free w kontenerze. Można to zrobić na dwa sposoby: za pomocą jednego polecenia `docker run` lub pliku `docker-compose.yml`.

#### Opcja 1: Docker run

Wykonaj następujące polecenie, aby pobrać obraz Oracle i uruchomić kontener:

```shell
docker run -d --name oracle-darmowy -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-darmowy` to nazwa kontenera.
- `-p 1521:1521` udostępnia domyślny port Oracle naTwojej maszynie.
- `-e ORACLE_PWD=secret123` ustawia hasło użytkownika administracyjnego `sys`.

#### Opcja 2: Docker Compose

Utwórz plik `docker-compose.yml` o następującej treści:

```yaml
services:
  oracle-darmowy:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-darmowy
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: secret123
    volumes:
      - oracle-dane:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-dane:
```

Wolumen `oracle-dane` przechowuje pliki bazy danych, dzięki czemu dane nie zostaną utracone po usunięciu kontenera.

Następnie uruchom kontener:

```shell
docker compose up -d
```

#### Sprawdź, czy Oracle jest gotowy

Pierwsze uruchomienie może zająć kilka minut. Śledź logi kontenera:

```shell
docker logs -f oracle-darmowy
```

Gdy pojawi się komunikat `DATABASE IS READY TO USE!`, Oracle jest gotowy.

## Utwórz użytkownika dla Netuno

Netuno potrzebuje własnego użytkownika bazy danych, aby połączyć się z Oracle. W Oracle użytkownik i jego schemat to to samo, dlatego tabele utworzone przez Netuno będą należeć do tego użytkownika.

#### 1. Połącz się z bazą danych jako administrator

Otwórz SQL\*Plus wewnątrz kontenera, logując się jako użytkownik `sys` z hasłem zdefiniowanym w `ORACLE_PWD`:

```shell
docker exec -it oracle-darmowy sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-darmowy` to nazwa kontenera.
- `sys/secret123` to użytkownik administracyjny i jego hasło.
- `//localhost:1521/FREEPDB1` łączy się z `FREEPDB1`, podłączalną bazą danych (PDB), która jest gotowa do użycia w Oracle Database Free.
- `as sysdba` otwiera sesję z uprawnieniami administratora.

#### 2. Wybierz podłączalną bazę danych

Upewnij się, że sesja działa wewnątrz `FREEPDB1`, aby użytkownik został utworzony tam, a nie w kontenerze głównym (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Ponieważ powyższe połączenie już wskazuje na `FREEPDB1`, to polecenie tylko to potwierdza, ale jest obowiązkowe, jeśli połączono się bez określenia PDB.

#### 3. Utwórz użytkownika

Utwórz użytkownika `netuno` z hasłem i zezwól mu na korzystanie z przestrzeni w przestrzeni tabel `users`, gdzie będą przechowywane jego tabele:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Nadaj uprawnienia

Nadaj użytkownikowi uprawnienia potrzebne, aby Netuno mógł połączyć się i zarządzać własną strukturą:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` pozwala użytkownikowi połączyć się z bazą danych.
- `CREATE TABLE` pozwala użytkownikowi tworzyć tabele.
- `CREATE SEQUENCE` pozwala użytkownikowi tworzyć sekwencje używane do generowania identyfikatorów.
- `CREATE VIEW` pozwala użytkownikowi tworzyć widoki.

#### 5. Wyjście z SQL\*Plus

```sql
EXIT;
```

Użytkownik `netuno` jest teraz gotowy do użycia w konfiguracji aplikacji Netuno.

## Utwórz nową aplikację

Aby utworzyć nową aplikację w Netuno połączoną z Oracle, wykonaj standardowe kroki tworzenia nowej aplikacji w Netuno i wybierz silnik bazy danych *oracle*.

Następnie wykonaj kroki samouczka:

Po wybraniu silnika bazy danych Oracle zostaniesz poproszony o dane do nawiązania połączenia z bazą danych Oracle.

## Zmień konfigurację aplikacji

Aby aplikacja mogła współpracować z Oracle i tym samym zacząć używać Oracle jako głównej bazy danych aplikacji, zmień ustawienia środowiska w:

```
/web/app/TWOJA_APLIKACJA/config/_development.json
/web/app/TWOJA_APLIKACJA/config/_production.json
/web/app/TWOJA_APLIKACJA/config/_TWOJE_SRODOWISKO.json
```

Konfigurację należy wykonać w następujący sposób:

```
    ...
    "db": {
        "default": {
            "password": "secret123",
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

Jeśli chcesz połączyć się jako z alternatywną, a nie główną bazą danych, zmień _"default"_ na wybraną nazwę dla tego połączenia.