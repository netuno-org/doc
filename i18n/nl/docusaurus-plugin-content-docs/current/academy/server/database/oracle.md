---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle-configuratie in Docker

Met Docker geïnstalleerd is het mogelijk om Oracle Database Free in een container uit te voeren. Er zijn twee manieren om dit te doen: met één `docker run`-commando, of met een `docker-compose.yml`-bestand.

#### Optie 1: Docker run

Voer het volgende commando uit om de Oracle-image te downloaden en de container te starten:

```shell
docker run -d --name oracle-gratis -p 1521:1521 -e ORACLE_PWD=geheim123 container-registry.oracle.com/database/free
```

- `--name oracle-gratis` is de naam van de container.
- `-p 1521:1521` stelt de standaardpoort van Oracle beschikbaar op uw machine.
- `-e ORACLE_PWD=geheim123` stelt het wachtwoord van de beheerdersgebruiker `sys` in.

#### Optie 2: Docker Compose

Maak een `docker-compose.yml`-bestand met de volgende inhoud:

```yaml
services:
  oracle-gratis:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-gratis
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

Het volume `oracle-gegevens` bewaart de bestanden van de database, zodat uw gegevens niet verloren gaan wanneer de container wordt verwijderd.

Start daarna de container:

```shell
docker compose up -d
```

#### Controleren of Oracle gereed is

De eerste opstart/initialisatie kan enkele minuten duren. Volg de logs van de container:

```shell
docker logs -f oracle-gratis
```

Wanneer het bericht `DATABASE IS READY TO USE!` verschijnt, is Oracle gereed.

## Een gebruiker voor Netuno maken

Netuno heeft zijn eigen gebruiker in de database nodig om verbinding te maken met Oracle. In Oracle zijn een gebruiker en het bijbehorende schema hetzelfde, daarom zullen de tabellen die door Netuno worden gemaakt bij deze gebruiker horen.

#### 1. Verbinden met de database als beheerder

Open SQL\*Plus in de container, geverifieerd met de gebruiker `sys` en het wachtwoord dat is ingesteld in `ORACLE_PWD`:

```shell
docker exec -it oracle-gratis sqlplus sys/geheim123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-gratis` is de naam van de container.
- `sys/geheim123` is de beheerdersgebruiker en het bijbehorende wachtwoord.
- `//localhost:1521/FREEPDB1` maakt verbinding met `FREEPDB1`, de plugbare database (PDB) die direct bruikbaar is in Oracle Database Free.
- `as sysdba` opent de sessie met beheerdersrechten.

#### 2. De plugbare database selecteren

Zorg ervoor dat de sessie binnen `FREEPDB1` werkt, zodat de gebruiker daar wordt gemaakt en niet in de root-container (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Omdat de bovenstaande verbinding al naar `FREEPDB1` wijst, bevestigt dit commando het alleen, maar het is verplicht als u verbinding hebt gemaakt zonder de PDB op te geven.

#### 3. De gebruiker maken

Maak de gebruiker `netuno` met het bijbehorende wachtwoord en sta toe dat deze ruimte in de tablespace `users` gebruikt, waar de tabellen worden opgeslagen:

```sql
CREATE USER netuno IDENTIFIED BY "geheim123" QUOTA UNLIMITED ON users;
```

#### 4. De rechten verlenen

Geef de gebruiker de benodigde rechten voor Netuno om verbinding te maken en de eigen structuur te beheren:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` stelt de gebruiker in staat om verbinding te maken met de database.
- `CREATE TABLE` stelt de gebruiker in staat om tabellen te maken.
- `CREATE SEQUENCE` stelt de gebruiker in staat om sequences te maken, die worden gebruikt om de ID's te genereren.
- `CREATE VIEW` stelt de gebruiker in staat om views te maken.

#### 5. SQL\*Plus afsluiten

```sql
EXIT;
```

De gebruiker `netuno` is nu gereed om te worden gebruikt in de configuratie van de Netuno-applicatie.

## Een nieuwe applicatie maken

Om een nieuwe applicatie in Netuno te maken die verbonden is met Oracle, volgt u de normale stappen voor het maken van een nieuwe applicatie in Netuno en kiest u de database-engine *oracle*.

Volg dus de stappen van de tutorial:

Nadat u de database-engine Oracle hebt gekozen, worden de gegevens gevraagd om de verbinding met de Oracle-database tot stand te brengen.

## De configuratie van applicaties wijzigen

Om een applicatie met Oracle te laten werken en Oracle zo als hoofddatabase van de applicatie te gebruiken, wijzigt u de omgevingsconfiguraties in:

```
/web/app/JOUW_APP/config/_development.json
/web/app/JOUW_APP/config/_production.json
/web/app/JOUW_APP/config/_JOUW_OMGEVING.json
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

Als u als alternatieve en niet als hoofddatabase wilt verbinden, vervang dan `"default"` door de gewenste naam voor deze verbinding.