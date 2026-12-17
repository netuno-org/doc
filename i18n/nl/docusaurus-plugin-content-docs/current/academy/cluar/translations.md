---
sidebar_position: 10
id: translations
title: Vertalingen
sidebar_label: Vertalingen
---

Hoe u de vaste teksten van de website-interface vertaalt.

## Inleiding

**Woordenboeken** is het systeem voor het vertalen van vaste teksten in de website-interface — labels, meldingen, knopteksten — dingen die geen pagina-inhoud zijn, maar tekst die "ingebakken" zit in de code en toch in elke taal moet bestaan.

Het omvat twee formulieren in de backoffice:

- **Invoer** (`translation_entry`)
- **Woordenboek** (`translation`)

## Invoer

Definieert een vertaalsleutel — **Code** (`code`, gebruikt in de code om de waarde op te halen) en **Beschrijving**. Bijv.: een invoer `contactformulier-succes`, gebruikt voor het succesbericht van het contactformulier (precies deze verschijnt in de [`ContactForm`](/docs/academy/cluar/components/functionality) van de Functionaliteit).

## Woordenboek

Dit is de **vertaalde waarde** van een Invoer, voor een bepaald **Taal** (`language_id`) — veld **Waarde** (`value`, accepteert HTML).

:::info Geen algemene waarde/geen taal
In tegenstelling tot de [Instellingen](/docs/academy/cluar/settings) heeft het Woordenboek **geen** terugvalmechanisme zonder taal — elke Invoer heeft expliciet een Waarde nodig voor elke taal waarin deze wordt gebruikt. Als de vertaling in een taal ontbreekt, verschijnt de code van de Invoer zelf (bijv. `contactformulier-succes`), niet een algemene waarde.
:::

## Programmatisch

De klasse `website/src/common/Cluar.js` biedt functies om invoeren uit het woordenboek te lezen; deze retourneren allemaal de code van de invoer als er geen vertaling is (handig om ontbrekende vertalingen op te merken):

- `Cluar.translation(invoer)` — haalt de vertaalde waarde op in de huidige taal, zoals opgeslagen (kan HTML bevatten).
- `Cluar.plainTranslation(invoer)` — hetzelfde, maar verwijdert `<p>`- en `<br>`-tags. Deze wordt het meest gebruikt in interfacelabels (knoppen, formuliervelden, meldingen).
- `Cluar.plainTitle(invoer)` — hetzelfde, maar verwijdert alleen `<p>`-tags.
- `Cluar.plainHTML(invoer)` — verwijdert alle HTML-tags.
- `Cluar.translationNoParagraph(invoer)` — verwijdert alleen `<p>`-tags (equivalent aan `plainTitle`).

## Volgende stap

Verken de [Sjablonen](/docs/academy/cluar/templates).