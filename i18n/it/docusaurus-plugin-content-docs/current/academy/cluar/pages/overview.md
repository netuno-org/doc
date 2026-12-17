---
sidebar_position: 1
id: overview
title: Panoramica
sidebar_label: Panoramica
---

La **Pagina** è l'entità centrale di CLUAR: rappresenta un URL del sito web. Ogni pagina appartiene a una sola lingua — non esiste un'unica pagina "multilingue", ogni lingua ha la propria pagina (con il proprio `link`, titolo, contenuto, ecc.), e sono collegate tra loro solo tramite l'azione di [clonazione](/docs/academy/cluar/pages/cloning).

Ogni pagina appartiene a un'organizzazione. Le pagine possono avere sottopagine e, per impostazione predefinita, appartengono all'organizzazione della pagina padre.

## Campi

| Campo | Descrizione |
|---|---|
| **Titolo** (`title`) | Titolo della pagina. |
| **Collegamento** (`link`) | L'URL della pagina (es.: `/chi-siamo`). |
| **Lingua** (`language_id`) | Lingua a cui appartiene questa pagina. |
| **Padre** (`parent_id`) | Pagina padre, usata per costruire gerarchia/breadcrumb e sottomenu. |
| **Template** (`template`) | Template usato per renderizzare la pagina (vedi [Template](/docs/academy/cluar/templates)). È un select nel modulo, popolato dinamicamente con le cartelle esistenti in `website/src/pages/Template/`. |
| **Stato** (`status_id`) | Bozza o Pubblicata — riflette lo stato della versione attuale. |
| **Menu** (`menu`) | Se selezionato, la pagina appare nel menu di navigazione. |
| **Titolo Menu** (`menu_title`) | Titolo alternativo da mostrare nel menu (se vuoto, usa il Titolo della pagina). |
| **Navigabile** (`navigable`) | Controlla se la pagina è accessibile direttamente (anche senza apparire nel menu). |
| **Ordine** (`sorter`) | Posizione della pagina tra le sue "sorelle" (stesso `parent_id`). |
| **Descrizione** / **Parole chiave** | Meta tag SEO (`<meta name="description">` / `<meta name="keywords">`). |
| **Descrizione per i Social Network** / **Immagine per i Social Network** | Usate nei tag Open Graph (`og:description`, `og:image`) quando la pagina viene condivisa. |

## Passo successivo

Ogni pagina ha più versioni e passa attraverso un flusso di pubblicazione — vedi [Versioni e Pubblicazione](/docs/academy/cluar/pages/versions-publishing).