---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Configurarea Oracle în Docker

Cu Docker instalat, este posibil să rulați Oracle Database Free într-un container. Există două moduri de a face acest lucru: cu o singură comandă `docker run` sau cu un fișier `docker-compose.yml`.

#### Opțiunea 1: Docker run

Executați următoarea comandă pentru a descărca imaginea Oracle și a porni containerul:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` este numele containerului.
- `-p 1521:1521` expune portul implicit Oracle pe mașina dvs.
- `-e ORACLE_PWD=secret123` setează parola utilizatorului administrator `sys`.

#### Opțiunea 2: Docker Compose

Creați un fișier `docker-compose.yml` cu următorul conținut:

```yaml
services:
  oracle-free:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-free
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: secret123
    volumes:
      - oracle-date:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-date:
```

Volumul `oracle-date` păstrează fișierele bazei de date, astfel încât datele dvs. nu se pierd atunci când containerul este eliminat.

Apoi porniți containerul:

```shell
docker compose up -d
```

#### Verificați dacă Oracle este pregătit

Prima pornire poate dura câteva minute. Urmăriți jurnalele containerului:

```shell
docker logs -f oracle-free
```

Când apare mesajul `DATABASE IS READY TO USE!`, Oracle este pregătit.

## Creați un utilizator pentru Netuno

Netuno are nevoie de propriul său utilizator în baza de date pentru a se conecta la Oracle. În Oracle, un utilizator și schema sa sunt același lucru, așa că tabelele create de Netuno vor aparține acestui utilizator.

#### 1. Conectați-vă la baza de date ca administrator

Deschideți SQL\*Plus în interiorul containerului, autentificat cu utilizatorul `sys` și parola definită în `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` este numele containerului.
- `sys/secret123` este utilizatorul administrator și parola sa.
- `//localhost:1521/FREEPDB1` se conectează la `FREEPDB1`, baza de date conectabilă (PDB) care vine gata de utilizare în Oracle Database Free.
- `as sysdba` deschide sesiunea cu privilegii de administrator.

#### 2. Selectați baza de date conectabilă

Asigurați-vă că sesiunea lucrează în interiorul `FREEPDB1`, pentru ca utilizatorul să fie creat acolo și nu în containerul rădăcină (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Deoarece conexiunea de mai sus indică deja către `FREEPDB1`, această comandă doar o confirmă, dar este obligatorie dacă v-ați conectat fără a specifica PDB.

#### 3. Creați utilizatorul

Creați utilizatorul `netuno` cu parola sa și permiteți-i să utilizeze spațiu în tablespace-ul `users`, unde vor fi stocate tabelele sale:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Acordați permisiunile

Acordați utilizatorului permisiunile necesare pentru ca Netuno să se conecteze și să își gestioneze propria structură:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` permite utilizatorului să se conecteze la baza de date.
- `CREATE TABLE` permite utilizatorului să creeze tabele.
- `CREATE SEQUENCE` permite utilizatorului să creeze secvențe, utilizate pentru generarea ID-urilor.
- `CREATE VIEW` permite utilizatorului să creeze view-uri.

#### 5. Ieșiți din SQL\*Plus

```sql
EXIT;
```

Utilizatorul `netuno` este acum gata pentru a fi utilizat în configurația aplicației Netuno.

## Creați o aplicație nouă

Pentru a crea o aplicație nouă în Netuno conectată la Oracle, urmați pașii normali de creare a unei aplicații noi în Netuno și alegeți motorul de bază de date *oracle*.

Așadar, urmați pașii tutorialului:

După alegerea motorului de bază de date Oracle, vi se vor cere datele pentru a realiza conexiunea la baza de date Oracle.

## Modificați configurația aplicațiilor

Pentru ca o aplicație să poată lucra cu Oracle și astfel să înceapă să utilizeze Oracle ca bază de date principală a aplicației, modificați configurațiile de mediu în:

```
/web/app/APLICATIA_TA/config/_development.json
/web/app/APLICATIA_TA/config/_production.json
/web/app/APLICATIA_TA/config/_MEDIUL_TAU.json
```

Configurația trebuie făcută după cum urmează:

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

Dacă doriți să vă conectați ca o bază de date alternativă și nu principală, atunci schimbați _"default"_ cu numele dorit pentru această conexiune.