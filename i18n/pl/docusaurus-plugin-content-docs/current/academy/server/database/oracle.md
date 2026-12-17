---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Konfiguracja Oracle w Dockerze

Po zainstalowaniu Dockera można uruchomić Oracle Database Free w kontenerze. Istnieją dwa sposoby: za pomocą jednego polecenia `docker run` lub pliku `docker-compose.yml`.

#### Opcja 1: Docker run

Wykonaj następujące polecenie, aby pobrać obraz Oracle i uruchomić kontener:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=haslo123 container-registry.oracle.com/database/free
```

- `--name oracle-free` to nazwa kontenera.
- `-p 1521:1521` udostępnia domyślny port Oracle na Twojej maszynie.
- `-e ORACLE_PWD=haslo123` ustawia hasło użytkownika administracyjnego `sys`.

#### Opcja 2: Docker Compose

Utwórz plik `docker-compose.yml` o następującej treści:

```yaml
services:
  oracle-free:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-free
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: haslo123
    volumes:
      - oracle-data:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-data:
```

Wolumen `oracle-data` przechowuje pliki bazy danych, dzięki czemu dane nie zostaną utracone po usunięciu kontenera.

Następnie uruchom kontener:

```shell
docker compose up -d
```

#### Sprawdzenie, czy Oracle jest gotowy

Pierwsze uruchomienie/inicjalizacja może potrwać kilka minut. Obserwuj logi kontenera:

```shell
docker logs -f oracle-free
```

Gdy pojawi się komunikat `DATABASE IS READY TO USE!`, Oracle jest gotowy.

## Tworzenie użytkownika dla Netuno

Netuno potrzebuje własnego użytkownika w bazie danych, aby połączyć się z Oracle. W Oracle użytkownik i jego schemat to to samo, dlatego tabele utworzone przez Netuno będą należeć do tego użytkownika.

#### 1. Połączenie z bazą danych jako administrator

Otwórz SQL\*Plus wewnątrz kontenera, uwierzytelniając się jako użytkownik `sys` z hasłem zdefiniowanym w `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/haslo123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` to nazwa kontenera.
- `sys/haslo123` to użytkownik administracyjny i jego hasło.
- `//localhost:1521/FREEPDB1` łączy z `FREEPDB1`, podłączalną bazą danych (PDB) dostępną od razu w Oracle Database Free.
- `as sysdba` otwiera sesję z uprawnieniami administratora.

#### 2. Wybór podłączalnej bazy danych

Upewnij się, że sesja działa w `FREEPDB1`, aby użytkownik został utworzony tam, a nie w kontenerze głównym (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Ponieważ powyższe połączenie już wskazuje na `FREEPDB1`, to polecenie jedynie to potwierdza, ale jest obowiązkowe, jeśli połączono się bez określenia PDB.

#### 3. Utworzenie użytkownika

Utwórz użytkownika `netuno` z hasłem i zezwól mu na korzystanie z przestrzeni w tablespace `users`, gdzie będą przechowywane jego tabele:

```sql
CREATE USER netuno IDENTIFIED BY "haslo123" QUOTA UNLIMITED ON users;
```

#### 4. Nadanie uprawnień

Nadaj użytkownikowi uprawnienia niezbędne, aby Netuno mógł się połączyć i zarządzać własną strukturą:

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

## Tworzenie nowej aplikacji

Aby utworzyć nową aplikację w Netuno połączoną z Oracle, wykonaj zwykłe kroki tworzenia nowej aplikacji w Netuno i wybierz silnik bazy danych *oracle*.

Następnie wykonaj kroki z samouczka:

Po wybraniu silnika bazy danych Oracle zostaniesz poproszony o dane potrzebne do połączenia z bazą danych Oracle.

## Zmiana konfiguracji aplikacji

Aby aplikacja mogła pracować z Oracle i tym samym używać Oracle jako głównej bazy danych aplikacji, zmień konfiguracje środowiska w:

```
/web/app/TWOJA_APP/config/_development.json
/web/app/TWOJA_APP/config/_production.json
/web/app/TWOJA_APP/config/_TWOJE_SRODOWISKO.json
```

Konfiguracja powinna wyglądać następująco:

```
    ...
    "db": {
        "default": {
            "password": "haslo123",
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