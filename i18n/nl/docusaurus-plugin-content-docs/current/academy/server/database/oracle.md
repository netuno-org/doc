---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle-configuratie in Docker

Met Docker geïnstalleerd kunt u Oracle Database Free in een container draaien. Er zijn twee manieren om dit te doen: met één `docker run`-commando, of met een `docker-compose.yml`-bestand.

#### Optie 1: Docker run

Voer het volgende commando uit om de Oracle-image te downloaden en de container te starten:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=geheim123 container-registry.oracle.com/database/free
```

- `--name oracle-free` is de naam van de container.
- `-p 1521:1521` stelt de standaardpoort van Oracle op uw machine beschikbaar.
- `-e ORACLE_PWD=geheim123` stelt het wachtwoord in van de beheerder `sys`.

#### Optie 2: Docker Compose

Maak een `docker-compose.yml`-bestand met de volgende inhoud:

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
      - oracle-gegevens:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-gegevens:
```

Het volume `oracle-gegevens` bewaart de databasebestanden, zodat uw gegevens niet verloren gaan wanneer de container wordt verwijderd.

Start daarna de container:

```shell
docker compose up -d
```

#### Controleren of Oracle klaar is

De eerste start kan enkele minuten duren. Volg de logs van de container:

```shell
docker logs -f oracle-free
```

Wanneer de melding `DATABASE IS READY TO USE!` verschijnt, is Oracle klaar.

## Een gebruiker voor Netuno maken

Netuno heeft zijn eigen databasegebruiker nodig om verbinding te maken met Oracle. In Oracle zijn een gebruiker en zijn schema hetzelfde, dus de tabellen die door Netuno worden gemaakt, behoren toe aan deze gebruiker.

#### 1. Verbinding maken met de database als beheerder

Open SQL\*Plus in de container, ingelogd als de gebruiker `sys` met het wachtwoord dat is ingesteld in `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/geheim123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` is de naam van de container.
- `sys/geheim123` is de beheerder en zijn wachtwoord.
- `//localhost:1521/FREEPDB1` maakt verbinding met `FREEPDB1`, de pluggable database (PDB) die direct bruikbaar is in Oracle Database Free.
- `as sysdba` opent de sessie met beheerdersrechten.

#### 2. De pluggable database selecteren

Zorg ervoor dat de sessie in `FREEPDB1` werkt, zodat de gebruiker daar wordt aangemaakt en niet in de root-container (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Omdat de bovenstaande verbinding al naar `FREEPDB1` wijst, bevestigt dit commando het alleen, maar het is verplicht als u verbinding hebt gemaakt zonder de PDB op te geven.

#### 3. De gebruiker maken

Maak de gebruiker `netuno` met zijn wachtwoord en sta toe dat deze ruimte gebruikt in de tablespace `users`, waar zijn tabellen worden opgeslagen:

```sql
CREATE USER netuno IDENTIFIED BY "geheim123" QUOTA UNLIMITED ON users;
```

#### 4. De rechten toekennen

Geef de gebruiker de rechten die nodig zijn om Netuno te laten verbinden en zijn eigen structuur te beheren:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` staat de gebruiker toe verbinding te maken met de database.
- `CREATE TABLE` staat de gebruiker toe tabellen te maken.
- `CREATE SEQUENCE` staat de gebruiker toe sequences te maken, die worden gebruikt om de ID's te genereren.
- `CREATE VIEW` staat de gebruiker toe views te maken.

#### 5. SQL\*Plus afsluiten

```sql
EXIT;
```

De gebruiker `netuno` is nu klaar om te worden gebruikt in de configuratie van de Netuno-applicatie.

## Een nieuwe applicatie maken

Om een nieuwe applicatie in Netuno te maken die is verbonden met Oracle, volgt u de normale stappen voor het maken van een nieuwe applicatie in Netuno en kiest u de database-engine *oracle*.

Volg dus de stappen van de handleiding:

Nadat u de Oracle-database-engine hebt gekozen, worden de gegevens gevraagd om de verbinding met de Oracle-database tot stand te brengen.

## De applicatieconfiguratie wijzigen

Om een applicatie met Oracle te laten werken en Oracle zo als de hoofddatabase van de applicatie te gaan gebruiken, wijzigt u de omgevingsinstellingen in:

```
/web/app/UW_APP/config/_development.json
/web/app/UW_APP/config/_production.json
/web/app/UW_APP/config/_UW_OMGEVING.json
```

De configuratie moet als volgt worden ingesteld:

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

Als u wilt verbinden als een alternatieve database en niet als de hoofddatabase, verander dan _"default"_ in de gewenste naam voor deze verbinding.