---
sidebar_position: 10
id: translations
title: Vertalingen
sidebar_label: Vertalingen
---

Hoe de vaste interfaceteksten van de website worden vertaald.

## Inleiding

**Woordenboeken** is het systeem voor het vertalen van vaste interfaceteksten van de website — labels, berichten, knopteksten — zaken die geen pagina-inhoud zijn, maar tekst die "ingebed" is in code en toch in elke taal moet bestaan.

Het omvat twee formulieren in de backoffice:

- **Invoer** (`translation_entry`)
- **Woordenboek** (`translation`)

## Invoer

Definieert een vertaalsleutel — **Code** (`code`, gebruikt in code om de waarde op te halen) en **Beschrijving**. Bijv.: een invoer `contact-form-success`, gebruikt voor het succesbericht van het contactformulier (het is precies deze die verschijnt in de [`ContactForm`](/docs/academy/cluar/components/functionality) van de Functionaliteit).

## Woordenboek

Het is de **vertaalde waarde** van een Invoer, voor een bepaalde **Taal** (`language_id`) — veld **Waarde** (`value`, accepteert HTML).

:::info Geen generieke waarde/geen taal
In tegenstelling tot de [Instellingen](/docs/academy/cluar/settings), heeft het Woordenboek **geen** fallbackmechanisme zonder taal — elke Invoer moet een expliciet gedefinieerde Waarde hebben voor elke taal waarin deze wordt gebruikt. Als de vertaling in een taal ontbreekt, is de tekst die verschijnt de code van de Invoer zelf (bijv.: `contact-form-success`), niet een generieke waarde.
:::

## Programmatisch

De klasse `website/src/common/Cluar.js` biedt functies om woordenboekinvoeren te lezen, die allemaal de code van de invoer als resultaat teruggeven als er geen vertaling is (handig om ontbrekende vertalingen op te merken):

- `Cluar.translation(invoer)` — haalt de vertaalde waarde in de huidige taal op, zoals die is opgeslagen (kan HTML bevatten).
- `Cluar.plainTranslation(invoer)` — hetzelfde, maar verwijdert `<p>`- en `<br>`-tags. Deze wordt het meest gebruikt in interfacelabels (knoppen, formuliervelden, meldingen).
- `Cluar.plainTitle(invoer)` — hetzelfde, maar verwijdert alleen `<p>`-tags.
- `Cluar.plainHTML(invoer)` — verwijdert alle HTML-tags.
- `Cluar.translationNoParagraph(invoer)` — verwijdert alleen `<p>`-tags (equivalent aan `plainTitle`).

## Volgende stap

Verken de [Sjablonen](/docs/academy/cluar/templates).