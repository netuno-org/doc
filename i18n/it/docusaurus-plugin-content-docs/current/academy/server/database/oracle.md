---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Oracle Configuration in Docker

With Docker installed, you can run Oracle Database Free in a container. There are two ways to do it: with a single `docker run` command, or with a `docker-compose.yml` file.

#### Option 1: Docker run

Run the following command to download the Oracle image and start the container:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` is the name of the container.
- `-p 1521:1521` exposes Oracle's default port on your machine.
- `-e ORACLE_PWD=secret123` sets the password of the `sys` administrator user.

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

The `oracle-data` volume keeps the database files, so your data is not lost when the container is removed.

Then start the container:

```shell
docker compose up -d
```

#### Check that Oracle is ready

The first startup can take a few minutes. Follow the container logs:

```shell
docker logs -f oracle-free
```

When the message `DATABASE IS READY TO USE!` appears, Oracle is ready.

## Create a User for Netuno

Netuno needs its own database user to connect to Oracle. In Oracle, a user and its schema are the same thing, so the tables created by Netuno will belong to this user.

#### 1. Connect to the database as administrator

Open SQL\*Plus inside the container, logged in as the `sys` user with the password defined in `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` is the name of the container.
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

#### 4. Grant the permissions

Give the user the permissions needed for Netuno to connect and manage its own structure:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` allows the user to connect to the database.
- `CREATE TABLE` allows the user to create tables.
- `CREATE SEQUENCE` allows the user to create sequences, used to generate the IDs.
- `CREATE VIEW` allows the user to create views.

#### 5. Exit SQL\*Plus

```sql
EXIT;
```

The `netuno` user is now ready to be used in the Netuno application configuration.

## Create a new application

To create a new application in Netuno connected to Oracle, follow the normal steps for creating a new application in Netuno and choose the *oracle* database engine.

So follow the tutorial steps:

After choosing the Oracle database engine, you will be asked for the data to make the connection to the Oracle database.

## Change the application configuration

For an application to work with Oracle and thus start using Oracle as the application's main database, change the environment settings in:

```
/web/app/YOUR_APP/config/_development.json
/web/app/YOUR_APP/config/_production.json
/web/app/YOUR_APP/config/_YOUR_ENVIRONMENT.json
```

The configuration should be done as follows:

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

If you want to connect as an alternative rather than the main database, then change _"default"_ to the desired name for this connection.
