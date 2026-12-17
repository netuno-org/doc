---
sidebar_position: 2
id: apps
title: Applicazioni
---

Netuno è un server multi-applicazione che distribuisce l'accesso alle applicazioni tramite domini e sottodomini.

Numerose applicazioni web che possono essere sia pubbliche che private, poiché Netuno realizza la costruzione di backoffice. Quindi di norma le applicazioni hanno sempre un accesso privato, ma l'interfaccia pubblica è opzionale.

Quando si sviluppano più applicazioni in Netuno, queste possono essere disaccoppiate o anche accoppiate a livello di base di dati.

Questo significa che possiamo condividere la stessa base di dati tra più applicazioni oppure avere basi di dati separate per ciascuna applicazione.

## Cartella delle Applicazioni

Le applicazioni si trovano nella cartella `apps` nella radice di Netuno.

È dove si trovano tutte le applicazioni che Netuno può utilizzare.

Quando creiamo una nuova applicazione con il comando:

- `./netuno app`

Una cartella con il nome dell'applicazione viene creata all'interno della cartella `apps` per contenere tutta la struttura dell'applicazione.

Quando è necessario utilizzare un'applicazione già esistente, come un'applicazione disponibile su GIT, la si deve clonare
all'interno della cartella `apps`.

## Applicazioni Esterne

Netuno permette di avere applicazioni al di fuori della cartella `apps`.

Per configurare un'applicazione esterna si deve creare il file `nome-applicazione.json` all'interno della cartella `apps`.

In questo file JSON deve esserci un oggetto con la chiave `home` e con il percorso della cartella in cui si trova l'applicazione esterna.

> Può essere un percorso assoluto o relativo; normalmente qualsiasi forma di definizione del percorso funziona, purché il percorso sia corretto.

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

Nel file JSON è possibile sovrascrivere qualsiasi configurazione dell'applicazione; aggiungi nell'oggetto JSON la configurazione dell'applicazione che desideri modificare.

## Indirizzo dell'Applicazione

Netuno distribuisce automaticamente l'accesso alle applicazioni tramite dominio e sottodominio.

Quando arriva una richiesta a Netuno, il dominio viene elaborato nel modo seguente:

- `http://`**mia-app-sottodominio**`.mio-dominio.org/`

Netuno cerca fino al primo punto se esiste un'applicazione con questo nome.

> Tenendo presente che il carattere `-` (trattino) nel sottodominio viene automaticamente sostituito con `_` (underscore) per il nome dell'applicazione.
> 
> Perché il `-` (trattino) non è un carattere valido nel nome dell'applicazione e il `_` (underscore) non è un carattere valido nel dominio.
> 
> Questo adattamento, quindi, viene effettuato automaticamente all'interno di Netuno.

Se esiste un'applicazione con questo nome, sarà questa l'applicazione a ricevere la richiesta.

Se non esiste alcuna applicazione con questo nome, la richiesta verrà consegnata all'applicazione predefinita (_default_).

Questa risoluzione dei domini funziona anche quando si tratta di un sotto-sottodominio, ad esempio:

- `http://`**mia-app-sub-sottodominio**`.sottodominio.mio-dominio.org/`

Ovvero, fino al primo punto è definita quale sarà l'applicazione che riceverà la richiesta da elaborare.

E Netuno permette anche di definire un indirizzo esatto con dominio per l'applicazione; basta definire quale sarà l'indirizzo esatto in cui l'applicazione funzionerà.

Con la configurazione di `host` e `url` nelle applicazioni è possibile personalizzare gli indirizzi; vedi di più in:

- [Personalizzare gli URL](/docs/academy/server/custom-urls)

> Utilizzare la forma automatica per elaborare i domini consente il funzionamento delle applicazioni nella grande maggioranza dei casi; se comunque ci sono situazioni che richiedono un indirizzo completamente diverso e specifico per il funzionamento dell'applicazione, allora è necessario definirlo nella sua configurazione.

## Applicazioni Disaccoppiate in più Basi di Dati

Quando si tratta di applicazioni con ambiti completamente distinti, non avrà senso che condividano la stessa base di dati.

Immagina di avere un'applicazione per l'invio di Newsletter, un'altra per gestire Libri e un'altra per gestire le Consegne, e nessuna necessita di informazioni archiviate in un'altra applicazione: queste sono completamente indipendenti.

Così, non c'è motivo per cui condividano la stessa base di dati, e invece ognuna deve avere la propria base di dati:

![Applicazioni disaccoppiate.](/docs/assets/business/apps-db-pt-desacopladas.svg "Applicazioni disaccoppiate.")

In questo modo nessuna applicazione conosce le informazioni archiviate nelle altre applicazioni e tutto il suo funzionamento è indipendente dalle altre applicazioni esistenti.

## Applicazioni Accoppiate nella stessa Base di Dati

Quando lavoriamo con applicazioni che devono condividere informazioni e può esserci un grande volume di dati, la condivisione della base di dati è la soluzione più praticabile a livello di prestazioni, ma non è la migliore soluzione a livello di sicurezza e integrità dei dati.

Così, per questioni di sicurezza e integrità, normalmente vengono create grandi applicazioni web in cui tutto è centralizzato in un'applicazione complessa che utilizza la propria base di dati esclusiva; se l'applicazione necessita di dati esterni, allora può integrarsi con altre basi di dati e servizi web se necessario.

In questo caso, Netuno fornisce già tutti i mezzi per lo sviluppo di questo tipo di applicazioni, ma offre anche una buona soluzione per applicazioni con base di dati condivisa.

Essendo il problema principale la sicurezza e l'integrità dei dati, con Netuno quando più applicazioni utilizzano la stessa base di dati queste vengono automaticamente limitate alle proprie tabelle correlate ai propri form.

Permette di condividere il form e di conseguenza la sua tabella con le altre applicazioni accoppiate nella base di dati.

Immagina lo scenario in cui hai un'applicazione per la gestione di clienti, un'altra per la gestione di fornitori e un'altra per la fatturazione: questo perché avrai sia fatture di fornitori da pagare sia di clienti da incassare.

L'applicazione clienti non deve condividere dati con l'applicazione fornitori: sono applicazioni distinte.

Ma l'applicazione di fatturazione deve integrarsi con entrambe le applicazioni per ottenere i dati dell'applicazione clienti e fornitori, così da poter collegare le fatture e gestire incassi e pagamenti nelle diverse situazioni.

![Applicazioni Accoppiate.](/docs/assets/business/apps-db-pt-acopladas.svg "Applicazioni Accoppiate.")

Per garantire che le applicazioni non interferiscano con dati sensibili le une delle altre, si raccomanda anche l'utilizzo di accessi distinti alla base di dati per ciascuna applicazione, e si possono inoltre controllare tramite la base di dati i loro accessi alle tabelle per garantire che non vi siano interferenze indesiderate.

Per il resto Netuno effettua il controllo per separare ciò che appartiene a un'applicazione o all'altra e anche ciò che è condiviso tra esse.