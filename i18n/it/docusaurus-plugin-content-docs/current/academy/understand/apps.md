---
sidebar_position: 2
id: apps
title: Applicazioni
---

Netuno è un server multi-applicazione che distribuisce l'accesso alle applicazioni tramite domini e sottodomini.

Le applicazioni web multiple possono essere sia pubbliche che private, poiché Netuno realizza la costruzione di backoffice. Quindi, di norma, le applicazioni hanno sempre un accesso privato, ma l'interfaccia pubblica è opzionale.

Quando si sviluppano più applicazioni in Netuno, queste possono essere disaccoppiate o anche accoppiate a livello di database.

Questo significa che possiamo condividere lo stesso database tra più applicazioni o avere database separati per ogni applicazione.

## Cartella delle applicazioni

Le applicazioni si trovano nella cartella `apps` nella radice di Netuno.

È dove si trovano tutte le applicazioni che Netuno può utilizzare.

Quando creiamo una nuova applicazione con il comando:

- `./netuno app`

Una cartella con il nome dell'applicazione viene creata all'interno della cartella `apps` per contenere tutta la struttura dell'applicazione.

Quando è necessario utilizzare un'applicazione già esistente, come un'applicazione disponibile su GIT, è necessario clonarla
all'interno della cartella `apps`.

## Applicazioni esterne

Netuno permette di avere applicazioni al di fuori della cartella `apps`.

Per configurare un'applicazione esterna è necessario creare il file `nome-applicazione.json` all'interno della cartella `apps`.

Questo file JSON deve contenere un oggetto con la chiave `home` e il percorso della cartella in cui si trova l'applicazione esterna.

> Può essere un percorso assoluto, relativo; normalmente qualsiasi forma di definizione del percorso funziona, purché il
> percorso sia corretto.

Esempio con il percorso completo:

```json title="apps/mia_app.json"
{
  "home": "/home/utente/progetti/mia_app"
}
```

Esempio con il percorso relativo dalla cartella `apps`:

```json title="apps/cluar.json"
{
  "home": "../../../Sviluppo/cluar"
}
```

Esempio con scorciatoia speciale nel percorso, relativa alla cartella radice dell'utente:

```json title="apps/mia_applicazione.json"
{
  "home": "~/Progetti/MiaApplicazione"
}
```

Nel file JSON è possibile sovrascrivere qualsiasi configurazione dell'applicazione: aggiungere nell'oggetto JSON la
configurazione dell'applicazione che si desidera modificare.

## Indirizzo dell'applicazione

Netuno distribuisce automaticamente l'accesso alle applicazioni tramite il dominio e il sottodominio.

Quando arriva una richiesta a Netuno, il dominio viene elaborato come segue:

- `http://`**mia-app-sottodominio**`.mio-dominio.org/`

Netuno cerca fino al primo punto se esiste un'applicazione con questo nome.

> Il carattere `-` (trattino) nel sottodominio viene automaticamente sostituito da `_` (underscore) per il nome dell'applicazione.
> 
> Perché il `-` (trattino) non è un carattere valido nel nome dell'applicazione e l'`_` (underscore) non è un carattere valido nel dominio.
> 
> Questo adattamento, quindi, viene effettuato automaticamente all'interno di Netuno.

Se esiste un'applicazione con questo nome, sarà questa l'applicazione a ricevere la richiesta.

Se non esiste alcuna applicazione con questo nome, la richiesta verrà consegnata all'applicazione predefinita (_default_).

Questa risoluzione dei domini funziona anche quando si tratta di un sotto-sottodominio, ad esempio:

- `http://`**mia-app-sotto-sottodominio**`.sottodominio.mio-dominio.org/`

Ovvero, fino al primo punto viene definita quale sarà l'applicazione che riceverà la richiesta da elaborare.

E Netuno permette anche di definire un indirizzo esatto con dominio per l'applicazione; basta definire quale sarà l'indirizzo esatto in cui l'applicazione funzionerà.

Con la configurazione di `host` e `url` nelle applicazioni è possibile personalizzare gli indirizzi; vedi di più su:

- [Personalizzare gli URL](/docs/academy/server/custom-urls)

> Utilizzare la modalità automatica per elaborare i domini consente il funzionamento delle applicazioni nella grande maggioranza dei casi; se comunque ci sono situazioni che richiedono un indirizzo completamente diverso e specifico per il funzionamento dell'applicazione, allora è necessario definirlo nella sua configurazione.

## Applicazioni disaccoppiate su più database

Quando si tratta di applicazioni con ambiti completamente distinti, non ha senso che condividano lo stesso database.

Immagina di avere un'applicazione per l'invio di newsletter, un'altra per gestire libri e un'altra per gestire le consegne, e che nessuna necessiti di informazioni archiviate in un'altra applicazione: queste sono completamente indipendenti.

Quindi, non c'è motivo per cui condividano lo stesso database; piuttosto, ciascuna deve avere il proprio database:

![Applicazioni disaccoppiate.](/docs/assets/business/apps-db-pt-desacopladas.svg "Applicazioni disaccoppiate.")

In questo modo, nessuna applicazione conosce le informazioni archiviate nelle altre applicazioni e tutto il suo funzionamento è indipendente dalle altre applicazioni esistenti.

## Applicazioni accoppiate allo stesso database

Quando lavoriamo con applicazioni che devono condividere informazioni e può esserci un grande volume di dati, la condivisione del database è la soluzione più praticabile a livello di prestazioni, ma non è la soluzione migliore a livello di sicurezza e integrità dei dati.

Quindi, per motivi di sicurezza e integrità, normalmente vengono create grandi applicazioni web in cui tutto è centralizzato in un'applicazione complessa che utilizza il proprio database esclusivo; se l'applicazione necessita di dati esterni, può integrarsi con altri database e web service, se necessario.

In questo caso, Netuno fornisce già tutti i mezzi per lo sviluppo di questo tipo di applicazioni, ma offre anche una buona soluzione per applicazioni con database condiviso.

Essendo il problema principale la sicurezza e l'integrità dei dati, con Netuno, quando più applicazioni utilizzano lo stesso database, queste vengono automaticamente limitate alle proprie tabelle correlate ai propri moduli.

Consente di condividere il modulo e, di conseguenza, la sua tabella con le altre applicazioni accoppiate al database.

Immagina uno scenario in cui hai un'applicazione per la gestione dei clienti, un'altra per la gestione dei fornitori e un'altra per la fatturazione; questo perché avrai sia fatture di fornitori da pagare sia fatture di clienti da incassare.

L'applicazione dei clienti non deve condividere dati con l'applicazione dei fornitori; sono applicazioni distinte.

Ma l'applicazione di fatturazione deve integrarsi con entrambe le applicazioni per ottenere i dati dall'applicazione dei clienti e dei fornitori, così da poter collegare le fatture e gestire incassi e pagamenti nelle diverse situazioni.

![Applicazioni accoppiate.](/docs/assets/business/apps-db-pt-acopladas.svg "Applicazioni accoppiate.")

Per garantire che le applicazioni non interferiscano con i dati sensibili l'una dell'altra, si raccomanda anche l'utilizzo di accessi al database distinti per ciascuna applicazione, e si possono inoltre controllare, tramite il database, i relativi accessi alle tabelle per garantire che non vi siano interferenze indesiderate.

Per il resto, Netuno esegue il controllo per separare ciò che appartiene a un'applicazione o all'altra e anche ciò che è condiviso tra esse.