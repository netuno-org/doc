---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle Configuration in Docker

With Docker installed, you can run Oracle Database Free in a container. There are two ways to do this: with a single `docker run` command, or with a `docker-compose.yml` file.

#### Option 1: Docker run

Run the following command to download the Oracle image and start the container:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` is the container name.
- `-p 1521:1521` exposes Oracle's default port on your machine.
- `-e ORACLE_PWD=secret123` sets the password for the `sys` administrator user.

#### Option 2: Docker Compose

Create a `docker-compose.yml` file with the following content:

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
      - oracle-data:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-data:
```

The `oracle-data` volume stores the database files, so your data is not lost when the container is removed.

Then start the container:

```shell
docker compose up -d
```

#### Check if Oracle is ready

The first startup may take a few minutes. Follow the container logs:

```shell
docker logs -f oracle-free
```

When the message `DATABASE IS READY TO USE!` appears, Oracle is ready.

## Create a User for Netuno

Netuno needs its own database user to connect to Oracle. In Oracle, a user and its schema are the same thing, so the tables created by Netuno will belong to this user.

#### 1. Connect to the database as administrator

Open SQL\*Plus inside the container, authenticated with the `sys` user and the password set in `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` is the container name.
- `sys/secret123` is the administrator user and its password.
- `//localhost:1521/FREEPDB1` connects to `FREEPDB1`, the pluggable database (PDB) that comes ready to use in Oracle Database Free.
- `as sysdba` opens the session with administrator privileges.

#### 2. Select the pluggable database

Make sure the session is working inside `FREEPDB1`, so that the user is created there and not in the root container (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Since the connection above already points to `FREEPDB1`, this command only confirms it, but it is required if you connected without specifying the PDB.

#### 3. Create the user

Create the `netuno` user with its password and allow it to use space in the `users` tablespace, where its tables will be stored:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Grant permissions

Give the user the permissions needed for Netuno to connect and manage its own structure:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` allows the user to connect to the database.
- `CREATE TABLE` allows the user to create tables.
- `CREATE SEQUENCE` allows the user to create sequences, used to generate IDs.
- `CREATE VIEW` allows the user to create views.

#### 5. Exit SQL\*Plus

```sql
EXIT;
```

The `netuno` user is now ready to be used in the Netuno application configuration.

## Create a new application

To create a new application in Netuno connected to Oracle, follow the normal steps for creating a new application in Netuno and choose the *oracle* database engine.

Then follow the tutorial steps:

After choosing the Oracle database engine, you will be prompted for the details needed to connect to the Oracle database.

## Change application configuration

For an application to work with Oracle and thus use Oracle as its main database, change the environment settings in:

```
/web/app/YOUR_APP/config/_development.json
/web/app/YOUR_APP/config/_production.json
/web/app/YOUR_APP/config/_YOUR_ENVIRONMENT.json
```

The configuration should be made as follows:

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

If you want to connect as an alternative database rather than the main one, then change _"default"_ to the desired name for this connection.