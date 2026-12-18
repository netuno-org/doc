---
id: custom-urls
title: URL e Host personalizzati
sidebar_label: URL e Host personalizzati
---

## Introduzione

Netuno consente di modificare gli indirizzi predefiniti, ad esempio:

- L'indirizzo dell'interfaccia di amministrazione, `admin`.
- L'indirizzo dei file pubblici, come immagini, CSS e JS, `public`.
- L'indirizzo dei servizi dell'API REST, `services`.
- L'indirizzo dell'endpoint del protocollo MCP, `mcp`.

## URL

All'interno dell'applicazione che stai sviluppando, naviga fino al file di configurazione dell'ambiente. In questo esempio utilizzeremo il file di ambiente di sviluppo situato in:

- 📂 `config/_development.json`

Verifica se la configurazione URL non esista già; in caso contrario, aggiungi alla fine del file di configurazione (in formato JSON) i parametri di configurazione URL, ad esempio:

```json
{
    ...
    "url": {
        "admin": "/admin/",
        "public": "/public/",
        "services": "/api/",
        "mcp": "/mcp/"
    },
    ...
}
```

#### admin

Definisce il prefisso dell'indirizzo URL dell'interfaccia di amministrazione; il valore predefinito è semplicemente `/`.

#### public

Definisce il prefisso dell'indirizzo URL dei file statici pubblici come immagini, fogli di stile CSS e codice JavaScript; il valore predefinito è `/public`.

#### services

Definisce l'indirizzo URL iniziale dei servizi web dell'API REST; il valore predefinito è `/services`.

#### mcp

Definisce l'indirizzo URL iniziale dell'endpoint web del protocollo MCP; il valore predefinito è `/mcp`.

## Host

All'interno dell'applicazione che stai sviluppando, naviga fino al file di configurazione dell'ambiente. In questo esempio utilizzeremo il file di ambiente di sviluppo situato in:

- 📂 `config/_development.json`

Verifica se la configurazione Host (Domini) non esista già; in caso contrario, aggiungi alla fine del file di configurazione (in formato JSON) i parametri di configurazione Host, ad esempio:

- Se è presente un solo host, utilizza una stringa come valore:

```json
{
    ...
    "host": "mio-progetto.com",
    ...
}
```

- Se sono presenti più host, utilizza un array di stringhe come valore:

```json
{
    ...
    "host": [
        "mio-progetto.com",
        "www.mio-progetto.com"
    ],
    ...
}
```

In questo modo vengono definiti gli host/domini globali dell'applicazione; qualsiasi richiesta con uno di questi host che arrivi a Netuno verrà elaborata dall'applicazione.

Puoi anche definire host/domini specifici per ciascun tipo di server di servizi globali fornito da Netuno, ad esempio:

```json
{
    ...
    "host": {
        "admin": "admin.mio-progetto.com",
        "services": ["api.mio-progetto.com", "services.mio-progetto.com"],
        "mcp": "mcp.mio-progetto.com"
    },
    ...
}
```

Se è presente un solo host/dominio, utilizza un valore di tipo stringa; se sono presenti più host/domini, utilizza un array di stringhe. Entrambi sono supportati.

#### admin

Definisce l'indirizzo di dominio o host dell'indirizzo dell'interfaccia di amministrazione.

#### services

Definisce l'indirizzo di dominio o host dell'indirizzo dei servizi web dell'API REST.

#### mcp

Definisce l'indirizzo di dominio o host dell'indirizzo dell'endpoint del protocollo MCP.

## Conclusione

La personalizzazione degli URL è importante, sia per renderli più intuitivi sia per poterli rendere più complessi e aumentare la sicurezza.

E l'associazione dell'applicazione con Host o Domini specifici consente di migliorare la gestione degli accessi e la disponibilità

Ad esempio, all'indirizzo di amministrazione può essere aggiunto un prefisso con una sequenza di caratteri casuali, così solo chi lo conosce a memoria accederà all'indirizzo di accesso; ciò rende più difficile l'accesso ed evita gli attacchi.