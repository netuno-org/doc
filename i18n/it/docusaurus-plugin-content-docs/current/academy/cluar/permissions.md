---
sidebar_position: 12
id: permissions
title: Permessi
sidebar_label: Permessi
---

Come l'accesso al backoffice è controllato da ruoli e organizzazioni.

## Introduzione

CLUAR controlla l'accesso al backoffice tramite **ruoli** (gruppi), assegnati a persone all'interno di un'**organizzazione**. Ogni servizio REST del server è classificato in una categoria di accesso, e solo chi ha il ruolo giusto, all'interno dell'organizzazione giusta, può usarlo.

## Ruoli

Esistono 5 ruoli precreati (`user_group`):

| Codice | Nome |
|---|---|
| `administrator` | Amministratore |
| `editor` | Editor |
| `author` | Autore |
| `contributor` | Collaboratore |
| `subscriber` | Abbonato |

:::info Non tutti i ruoli hanno ancora permessi assegnati
Oggi, solo **Amministratore** e **Editor** hanno effettivamente accesso a qualcosa — sono gli unici ruoli referenziati nelle regole di accesso (vedi sotto). Autore, Collaboratore e Abbonato esistono già come opzione nel modulo, ma non hanno ancora alcun accesso configurato; assegnare uno di questi ruoli a qualcuno non gli dà, oggi, accesso a nulla nel backoffice.
:::

## Organizzazione

Una persona ha un ruolo solo **nel contesto di un'organizzazione** — il collegamento viene effettuato in `Organizzazione > Membri` (`organization_people`), associando Persona + Organizzazione + Ruolo.

Oggi esiste solo un'organizzazione, con il codice `admins`, ed è in essa che vengono verificati tutti i permessi. L'entità `organization` supporta la gerarchia (`parent_id`, organizzazioni "padre"), ma questa gerarchia non è ancora usata nelle attuali regole di permesso — tutte le verifiche puntano direttamente all'organizzazione `admins`.

## Primo accesso alla modalità di modifica

CLUAR distingue due luoghi diversi in cui si effettua il login:

- Il **backoffice di Netuno** (porta `9000` in sviluppo) — è dove si gestiscono direttamente gli utenti Netuno (`netuno_user`, la coppia username/password) e tutte le entità, inclusi Persona e Ruoli.
- L'**Area Riservata** del sito stesso (`/login`, porta `3000` in sviluppo) — è dove l'editor di contenuti accede quotidianamente, per accedere alla modalità di modifica delle pagine.

Per accedere all'Area Riservata e avere disponibile la modalità di modifica, è necessario un utente Netuno con login associato a una **Persona**, collegata all'organizzazione `admins` con il ruolo **Amministratore** o **Editor** (vedi [Organizzazione](#organizzazione) sopra).

### Utente predefinito

Il file `server/setup/030-people.js` di CLUAR crea già, per impostazione predefinita, una Persona "admin" collegata all'utente Netuno con `id: 2`, e `server/setup/050-organization_people.js` collega già questa Persona all'organizzazione `admins` con il ruolo **Amministratore** — ovvero, questo utente nasce già con accesso totale.

Il login di questo utente predefinito è:

```
utente: admin
password: admin
```

Con queste credenziali, è possibile accedere direttamente all'Area Riservata (`/login`) già come Amministratore — senza bisogno di alcun passaggio extra nel backoffice di Netuno prima.

:::info Cambia la password predefinita in produzione
`admin`/`admin` è una credenziale nota e prevedibile. Prima che un sito vada in produzione, cambia la password di questo utente (oppure crea un nuovo Amministratore e disattiva questo).
:::

### Creare nuovi utenti

Esistono due percorsi possibili:

**Dall'Area Riservata (consigliato):** in `Utenti > Crea Utente`, un unico modulo richiede nome, username, password, e-mail, Organizzazione e Ruolo — e crea tutto in una volta: l'utente Netuno, la Persona (già collegata a questo utente) e il collegamento all'organizzazione/ruolo scelti. Non è necessario passare dal backoffice di Netuno.

**Solo dal backoffice di Netuno:** poiché il backoffice dà accesso diretto a tutte le entità, è anche possibile eseguire manualmente gli stessi 3 passaggi, senza uscire da lì:

1. Creare l'utente Netuno (`netuno_user`), con username/password scelti.
2. Creare una **Persona**, associandola a questo utente Netuno.
3. In `Organizzazione > Membri`, associare questa Persona all'organizzazione `admins`, con il ruolo Amministratore o Editor.

In entrambi i casi, la persona creata può già accedere a `/login` e avere accesso alla modalità di modifica.

## Come vengono applicati i permessi

Ogni servizio del server è classificato in una di queste categorie, definite in `server/core/cluar.permission.*`:

| Categoria | Chi ha accesso | Esempi |
|---|---|---|
| **Pubblici** | Chiunque, senza login | Contatto, avatar, login |
| **Gestione dei contenuti** | Amministratore + Editor | Pagine, versioni, componenti, dizionario, azioni |
| **Amministrazione del sito** | Solo Amministratore | Configurazioni, lingue, sincronizzazione |
| **Gestione degli accessi** | Solo Amministratore | Organizzazioni, persone, utenti |

Qualsiasi servizio che non sia elencato in una di queste categorie è **negato per impostazione predefinita** — è una decisione deliberata del codice (commentata esplicitamente nel file), affinché dimenticare di classificare un nuovo servizio comporti un blocco, e non un accesso libero per distrazione.

:::info I permessi non vengono applicati in ambiente di sviluppo
In ambiente `dev`, `cluar.permission.*` libera tutti i servizi fin dall'inizio, prima di qualsiasi verifica — ovvero, **i permessi vengono realmente applicati solo in produzione/staging**. Durante i test locali, qualsiasi utente con login ha accesso a tutto, indipendentemente dal ruolo.
:::

## Interfaccia: anche il menu filtra in base ai permessi

Oltre al blocco sul server, il menu laterale dell'Area Riservata (`website/src/components/SideMenu`) filtra anche gli elementi visibili in base al ruolo della persona connessa — per non mostrare opzioni che non avrebbe il permesso di usare.

:::info Mantenere le due liste sincronizzate
La lista di "chi può vedere cosa" nel `SideMenu` viene mantenuta manualmente allineata con `cluar.permission.*`, `cluar.permission.*` e `cluar.permission.*` del `cluar.permission.*` — sono due liste separate, una nel frontend e l'altra nel backend. Quando si aggiunge un nuovo servizio protetto, è necessario aggiornare entrambe; cambiare solo il server nasconde l'errore (il menu continua a mostrare un'opzione che in pratica verrà negata), e cambiare solo il menu non protegge nulla di fatto.
:::

## Come proteggere un nuovo servizio

1. Crea il servizio normalmente in `server/services/`.
2. Aggiungi il percorso del servizio (`path/method`) alla lista corretta in `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` o `cluar.permission.*` — a seconda di chi deve poterlo usare. Se è pubblico, aggiungilo a `cluar.permission.*`.
3. Se il servizio ha un elemento corrispondente nel menu dell'Area Riservata, aggiorna anche il `SideMenu` affinché il filtro corrisponda al permesso reale.