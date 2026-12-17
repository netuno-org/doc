---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Configurazione di Oracle in Docker

Con Docker installato, è possibile eseguire Oracle Database Free in un container. Ci sono due modi per farlo: con un singolo comando `docker run`, oppure con un file `docker-compose.yml`.

#### Opzione 1: Docker run

Esegui il seguente comando per scaricare l'immagine Oracle e avviare il container:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` è il nome del container.
- `-p 1521:1521` espone la porta predefinita di Oracle sulla tua macchina.
- `-e ORACLE_PWD=secret123` imposta la password dell'utente amministratore `sys`.

#### Opzione 2: Docker Compose

Crea un file `docker-compose.yml` con il seguente contenuto:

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

Il volume `oracle-data` conserva i file del database, così i tuoi dati non vanno persi quando il container viene rimosso.

Poi avvia il container:

```shell
docker compose up -d
```

#### Verificare che Oracle sia pronto

Il primo avvio può richiedere alcuni minuti. Segui i log del container:

```shell
docker logs -f oracle-free
```

Quando appare il messaggio `DATABASE IS READY TO USE!`, Oracle è pronto.

## Creare un utente per Netuno

Netuno necessita del proprio utente nel database per connettersi a Oracle. In Oracle, un utente e il suo schema sono la stessa cosa, quindi le tabelle create da Netuno apparterranno a questo utente.

#### 1. Connettersi al database come amministratore

Apri SQL\*Plus all'interno del container, autenticato con l'utente `sys` e la password definita in `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` è il nome del container.
- `sys/secret123` è l'utente amministratore e la sua password.
- `//localhost:1521/FREEPDB1` si connette a `FREEPDB1`, il database pluggable (PDB) che viene fornito pronto all'uso in Oracle Database Free.
- `as sysdba` apre la sessione con privilegi di amministratore.

#### 2. Selezionare il database pluggable

Assicurati che la sessione stia lavorando all'interno di `FREEPDB1`, in modo che l'utente venga creato lì e non nel container radice (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Poiché la connessione sopra punta già a `FREEPDB1`, questo comando lo conferma soltanto, ma è obbligatorio se ti sei connesso senza specificare la PDB.

#### 3. Creare l'utente

Crea l'utente `netuno` con la sua password e consentigli di utilizzare spazio nel tablespace `users`, dove verranno archiviate le sue tabelle:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Concedere i permessi

Concedi all'utente i permessi necessari affinché Netuno possa connettersi e gestire la propria struttura:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` consente all'utente di connettersi al database.
- `CREATE TABLE` consente all'utente di creare tabelle.
- `CREATE SEQUENCE` consente all'utente di creare sequenze, utilizzate per generare gli ID.
- `CREATE VIEW` consente all'utente di creare view.

#### 5. Uscire da SQL\*Plus

```sql
EXIT;
```

L'utente `netuno` è ora pronto per essere utilizzato nella configurazione dell'applicazione Netuno.

## Creare una nuova applicazione

Per creare una nuova applicazione in Netuno connessa a Oracle, segui i normali passaggi di creazione di una nuova applicazione in Netuno e scegli il motore di database *oracle*.

Quindi segui i passaggi del tutorial:

Dopo aver scelto il motore di database Oracle, verranno richiesti i dati per effettuare la connessione al database Oracle.

## Modificare la configurazione delle applicazioni

Per consentire a un'applicazione di funzionare con Oracle e iniziare così a utilizzare Oracle come database principale dell'applicazione, modifica le impostazioni di ambiente in:

```
/web/app/TUA_APP/config/_development.json
/web/app/TUA_APP/config/_production.json
/web/app/TUA_APP/config/_TUO_AMBIENTE.json
```

La configurazione deve essere fatta come segue:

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

Se desideri connetterti come database alternativo e non principale, sostituisci _"default"_ con il nome desiderato per questa connessione.