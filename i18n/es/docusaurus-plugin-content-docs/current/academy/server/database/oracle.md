---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Configuración de Oracle en Docker

Con Docker instalado, es posible ejecutar Oracle Database Free en un contenedor. Existen dos formas de hacerlo: con un único comando `docker run`, o con un archivo `docker-compose.yml`.

#### Opción 1: Docker run

Ejecute el siguiente comando para descargar la imagen de Oracle e iniciar el contenedor:

```shell
docker run -d --name oracle-libre -p 1521:1521 -e ORACLE_PWD=secreto123 container-registry.oracle.com/database/free
```

- `--name oracle-libre` es el nombre del contenedor.
- `-p 1521:1521` expone el puerto predeterminado de Oracle en su máquina.
- `-e ORACLE_PWD=secreto123` define la contraseña del usuario administrador `sys`.

#### Opción 2: Docker Compose

Cree un archivo `docker-compose.yml` con el siguiente contenido:

```yaml
services:
  oracle-libre:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-libre
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: secreto123
    volumes:
      - oracle-datos:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-datos:
```

El volumen `oracle-datos` guarda los archivos de la base de datos, así sus datos no se pierden cuando se elimine el contenedor.

Después, inicie el contenedor:

```shell
docker compose up -d
```

#### Verificar si Oracle está listo

El primer arranque/inicialización puede tardar algunos minutos. Supervise los logs del contenedor:

```shell
docker logs -f oracle-libre
```

Cuando aparezca el mensaje `DATABASE IS READY TO USE!`, Oracle está listo.

## Crear un usuario para Netuno

Netuno necesita su propio usuario en la base de datos para conectarse a Oracle. En Oracle, un usuario y su esquema son lo mismo, por lo que las tablas creadas por Netuno pertenecerán a este usuario.

#### 1. Conectar a la base de datos como administrador

Abra SQL\*Plus dentro del contenedor, autenticado con el usuario `sys` y la contraseña definida en `ORACLE_PWD`:

```shell
docker exec -it oracle-libre sqlplus sys/secreto123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-libre` es el nombre del contenedor.
- `sys/secreto123` es el usuario administrador y su contraseña.
- `//localhost:1521/FREEPDB1` conecta con `FREEPDB1`, la base de datos conectable (PDB) que viene lista para usar en Oracle Database Free.
- `as sysdba` abre la sesión con privilegios de administrador.

#### 2. Seleccionar la base de datos conectable

Asegúrese de que la sesión está trabajando dentro de `FREEPDB1`, para que el usuario se cree allí y no en el contenedor raíz (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Como la conexión anterior ya apunta a `FREEPDB1`, este comando solo lo confirma, pero es obligatorio si se ha conectado sin especificar la PDB.

#### 3. Crear el usuario

Cree el usuario `netuno` con su contraseña y permita que utilice espacio en el tablespace `users`, donde se almacenarán sus tablas:

```sql
CREATE USER netuno IDENTIFIED BY "secreto123" QUOTA UNLIMITED ON users;
```

#### 4. Conceder los permisos

Dé al usuario los permisos necesarios para que Netuno se conecte y gestione su propia estructura:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` permite al usuario conectarse a la base de datos.
- `CREATE TABLE` permite al usuario crear tablas.
- `CREATE SEQUENCE` permite al usuario crear secuencias, utilizadas para generar los ID.
- `CREATE VIEW` permite al usuario crear vistas.

#### 5. Salir de SQL\*Plus

```sql
EXIT;
```

El usuario `netuno` ya está listo para utilizarse en la configuración de la aplicación Netuno.

## Crear una nueva aplicación

Para crear una nueva aplicación en Netuno conectada a Oracle, siga los pasos habituales de creación de una nueva aplicación en Netuno y elija el motor de base de datos *oracle*.

Así, siga los pasos del tutorial:

Después de elegir el motor de base de datos Oracle, se solicitarán los datos para realizar la conexión a la base de datos Oracle.

## Cambiar la configuración de aplicaciones

Para que una aplicación pueda trabajar con Oracle y pase así a utilizar Oracle como base de datos principal de la aplicación, cambie las configuraciones de entorno en:

```
/web/app/SU_APP/config/_development.json
/web/app/SU_APP/config/_production.json
/web/app/SU_APP/config/_SU_AMBIENTE.json
```

La configuración deberá realizarse de la siguiente forma:

```
    ...
    "db": {
        "default": {
            "password": "secreto123",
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

Si desea conectar como una base de datos alternativa y no principal, cambie el _"default"_ por el nombre deseado para esta conexión.