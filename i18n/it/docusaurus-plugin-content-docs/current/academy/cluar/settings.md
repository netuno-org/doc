---
sidebar_position: 9
id: settings
title: Configurazioni
sidebar_label: Configurazioni
---

Il sistema di parametri chiave/valore gestito dall'editor di contenuti, senza bisogno di codice.

## Introduzione

**Configurazioni** è un sistema di parametri chiave/valore, gestito dall'editor di contenuti nel backoffice — pensato per valori del sito web che cambiano spesso o variano in base alla lingua (es.: numero di telefono, indirizzo, link ai social media, un'immagine del logo), senza bisogno di toccare il codice.

Comprende tre moduli nel backoffice:

- **Tipo** (`configuration_parameter_type`)
- **Parametro** (`configuration_parameter`)
- **Configurazione** (`configuration`)

## Tipo

Definisce quale tipo di valore accetta un Parametro. Ha solo **Codice** (`code`) e **Nome** (`name`). Sono già precreati per impostazione predefinita:

| Codice | Nome |
|---|---|
| `boolean` | Booleano |
| `number` | Numero |
| `image` | Immagine |
| `color` | Colore |
| `text` | Testo |
| `html` | HTML |

## Parametro

Definisce una "chiave" di configurazione — **Codice** (`code`, usato nel codice per recuperare il valore), **Descrizione** e il **Tipo** (quale dei tipi sopra). Es.: un parametro `numero-telefono`, di tipo Testo.

## Configurazione

È il **valore** di un Parametro, per una determinata **Lingua** — **Valore** (`value`, testo) o **Immagine** (`value_img`), a seconda del tipo di parametro.

### Valori senza lingua (fallback generico)

Se il campo **Lingua** di una Configurazione viene lasciato vuoto, quel valore viene usato come **fallback per tutte le lingue** che non hanno un proprio valore definito per quel parametro. Questo evita di dover duplicare lo stesso valore (es.: un numero di telefono uguale in tutte le lingue) in ogni lingua separatamente — si definisce una volta sola, senza lingua associata, e si definisce un valore specifico per lingua solo dove è realmente diverso.

## Programmaticamente

La classe `website/src/common/Cluar.js` mette a disposizione funzioni per leggere le configurazioni:

- `Cluar.configuration(parametro)` — ottiene il valore di un parametro nella lingua corrente; se non esiste un valore per quella lingua, usa il valore senza lingua (fallback); se non esiste nessuno dei due, restituisce il nome stesso del parametro (utile per notare rapidamente una configurazione mancante).
- `Cluar.configurationNumber(parametro)` — uguale, ma converte il valore in numero (0 se non è numerico).
- `Cluar.configurationMultilines(parametro)` — uguale, ma converte le interruzioni di riga in `<br>`.

## Prossimo passo

Esplora le [Traduzioni](/docs/academy/cluar/translations).