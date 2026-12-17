---
sidebar_position: 1
id: overview
title: Overzicht
sidebar_label: Overzicht
---

De **Pagina** is de centrale entiteit van CLUAR: vertegenwoordigt een URL van de website. Elke pagina behoort tot één enkele taal — er bestaat geen enkele "meertalige" pagina; elke taal heeft zijn eigen pagina (met zijn eigen `link`, titel, inhoud, enz.), en ze zijn alleen met elkaar verbonden via de actie [klonen](/docs/academy/cluar/pages/cloning).

Elke pagina behoort tot een organisatie. Pagina's kunnen subpagina's hebben en behoren standaard tot de organisatie van de bovenliggende pagina.

## Velden

| Veld | Beschrijving |
|---|---|
| **Titel** (`title`) | Titel van de pagina. |
| **Link** (`link`) | De URL van de pagina (bijv.: `/over-ons`). |
| **Taal** (`language_id`) | Taal waartoe deze pagina behoort. |
| **Bovenliggende pagina** (`parent_id`) | Bovenliggende pagina, gebruikt om hiërarchie/breadcrumbs en submenu's op te bouwen. |
| **Sjabloon** (`template`) | Sjabloon dat wordt gebruikt om de pagina te renderen (zie [Sjablonen](/docs/academy/cluar/templates)). Het is een select in het formulier, dynamisch gevuld met de bestaande mappen in `website/src/pages/Template/`. |
| **Status** (`status_id`) | Concept of Gepubliceerd — weerspiegelt de status van de huidige versie. |
| **Menu** (`menu`) | Indien aangevinkt, verschijnt de pagina in het navigatiemenu. |
| **Menutitel** (`menu_title`) | Alternatieve titel om in het menu weer te geven (indien leeg, wordt de Titel van de pagina gebruikt). |
| **Navigeerbaar** (`navigable`) | Bepaalt of de pagina rechtstreeks toegankelijk is (zelfs zonder in het menu te verschijnen). |
| **Volgorde** (`sorter`) | Positie van de pagina tussen zijn "zusterpagina's" (dezelfde `parent_id`). |
| **Beschrijving** / **Trefwoorden** | SEO-meta-tags (`<meta name="description">` / `<meta name="keywords">`). |
| **Beschrijving voor sociale media** / **Afbeelding voor sociale media** | Gebruikt in Open Graph-tags (`og:description`, `og:image`) wanneer de pagina wordt gedeeld. |

## Volgende stap

Elke pagina heeft meerdere versies en doorloopt een publicatieproces — zie [Versies en publicatie](/docs/academy/cluar/pages/versions-publishing).