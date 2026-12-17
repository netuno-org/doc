---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Configuration d'Oracle dans Docker

Avec Docker installé, il est possible d'exécuter Oracle Database Free dans un conteneur. Il existe deux façons de le faire : avec une seule commande `docker run`, ou avec un fichier `docker-compose.yml`.

#### Option 1 : Docker run

Exécutez la commande suivante pour télécharger l'image Oracle et démarrer le conteneur :

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` est le nom du conteneur.
- `-p 1521:1521` expose le port par défaut d'Oracle sur votre machine.
- `-e ORACLE_PWD=secret123` définit le mot de passe de l'utilisateur administrateur `sys`.

#### Option 2 : Docker Compose

Créez un fichier `docker-compose.yml` avec le contenu suivant :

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
      - donnees-oracle:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  donnees-oracle:
```

Le volume `donnees-oracle` conserve les fichiers de la base de données, ainsi vos données ne sont pas perdues lorsque le conteneur est supprimé.

Ensuite, démarrez le conteneur :

```shell
docker compose up -d
```

#### Vérifier qu'Oracle est prêt

Le premier démarrage peut prendre quelques minutes. Suivez les journaux du conteneur :

```shell
docker logs -f oracle-free
```

Lorsque le message `DATABASE IS READY TO USE!` apparaît, Oracle est prêt.

## Créer un utilisateur pour Netuno

Netuno a besoin de son propre utilisateur dans la base de données pour se connecter à Oracle. Dans Oracle, un utilisateur et son schéma sont une seule et même chose ; les tables créées par Netuno appartiendront donc à cet utilisateur.

#### 1. Se connecter à la base de données en tant qu'administrateur

Ouvrez SQL\*Plus dans le conteneur, authentifié avec l'utilisateur `sys` et le mot de passe défini dans `ORACLE_PWD` :

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` est le nom du conteneur.
- `sys/secret123` est l'utilisateur administrateur et son mot de passe.
- `//localhost:1521/FREEPDB1` se connecte à `FREEPDB1`, la base de données enfichable (PDB) fournie prête à l'emploi dans Oracle Database Free.
- `as sysdba` ouvre la session avec des privilèges d'administrateur.

#### 2. Sélectionner la base de données enfichable

Assurez-vous que la session fonctionne dans `FREEPDB1`, afin que l'utilisateur soit créé dans cette base et non dans le conteneur racine (`CDB$ROOT`) :

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Comme la connexion ci-dessus pointe déjà vers `FREEPDB1`, cette commande ne fait que le confirmer, mais elle est obligatoire si vous vous êtes connecté sans spécifier la PDB.

#### 3. Créer l'utilisateur

Créez l'utilisateur `netuno` avec son mot de passe et autorisez-le à utiliser de l'espace dans le tablespace `users`, où ses tables seront stockées :

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Accorder les autorisations

Accordez à l'utilisateur les autorisations nécessaires pour que Netuno se connecte et gère sa propre structure :

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` permet à l'utilisateur de se connecter à la base de données.
- `CREATE TABLE` permet à l'utilisateur de créer des tables.
- `CREATE SEQUENCE` permet à l'utilisateur de créer des séquences, utilisées pour générer les ID.
- `CREATE VIEW` permet à l'utilisateur de créer des vues.

#### 5. Quitter SQL\*Plus

```sql
EXIT;
```

L'utilisateur `netuno` est maintenant prêt à être utilisé dans la configuration de l'application Netuno.

## Créer une nouvelle application

Pour créer une nouvelle application dans Netuno connectée à Oracle, suivez les étapes habituelles de création d'une nouvelle application dans Netuno et choisissez le moteur de base de données *oracle*.

Suivez donc les étapes du tutoriel :

Après avoir choisi le moteur de base de données Oracle, les informations nécessaires pour établir la connexion à la base de données Oracle vous seront demandées.

## Modifier la configuration des applications

Pour qu'une application puisse fonctionner avec Oracle et utiliser ainsi Oracle comme base de données principale de l'application, modifiez les configurations d'environnement dans :

```
/web/app/VOTRE_APP/config/_development.json
/web/app/VOTRE_APP/config/_production.json
/web/app/VOTRE_APP/config/_VOTRE_ENVIRONNEMENT.json
```

La configuration doit être effectuée de la manière suivante :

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

Si vous souhaitez vous connecter en tant que base de données alternative et non principale, remplacez alors _"default"_ par le nom souhaité pour cette connexion.