---
sidebar_position: 9
id: settings
title: Instellingen
sidebar_label: Instellingen
---

Het sleutel/waarde-parametersysteem dat door de contenteditor wordt beheerd, zonder code nodig te hebben.

## Inleiding

**Instellingen** is een systeem van sleutel/waarde-parameters, beheerd door de contenteditor in de backoffice — bedoeld voor waarden van de website die vaak veranderen of per taal verschillen (bijv.: telefoonnummer, adres, links naar sociale media, een logoafbeelding), zonder aan code te hoeven raken.

Het omvat drie formulieren in de backoffice:

- **Type** (`configuration_parameter_type`)
- **Parameter** (`configuration_parameter`)
- **Configuratie** (`configuration`)

## Type

Bepaalt welk type waarde een Parameter accepteert. Het heeft alleen **Code** (`code`) en **Naam** (`name`). De volgende zijn standaard al aangemaakt:

| Code | Naam |
|---|---|
| `boolean` | Booleaans |
| `number` | Getal |
| `image` | Afbeelding |
| `color` | Kleur |
| `text` | Tekst |
| `html` | HTML |

## Parameter

Definieert een configuratiesleutel — **Code** (`code`, gebruikt in de code om de waarde op te halen), **Beschrijving** en het **Type** (welk van de bovenstaande typen). Bijv.: een parameter `telefoonnummer`, van het type Tekst.

## Configuratie

Het is de **waarde** van een Parameter, voor een bepaalde **Taal** — **Waarde** (`value`, tekst) of **Afbeelding** (`value_img`), afhankelijk van het type van de parameter.

### Waarden zonder taal (generieke fallback)

Als het veld **Taal** van een Configuratie leeg blijft, wordt die waarde gebruikt als **fallback voor alle talen** die geen eigen waarde hebben gedefinieerd voor die parameter. Dit voorkomt dat dezelfde waarde (bijv.: een telefoonnummer dat in alle talen hetzelfde is) voor elke taal afzonderlijk moet worden gedupliceerd — je definieert het één keer, zonder gekoppelde taal, en definieert alleen per taal een specifieke waarde waar die echt verschilt.

## Programmatisch

De klasse `website/src/common/Cluar.js` biedt functies om configuraties te lezen:

- `Cluar.configuration(parameter)` — haalt de waarde van een parameter op in de huidige taal; als er geen waarde is voor die taal, gebruikt het de waarde zonder taal (fallback); als geen van beide bestaat, retourneert het de parameternaam zelf (handig om snel een ontbrekende configuratie op te merken).
- `Cluar.configurationNumber(parameter)` — hetzelfde, maar converteert de waarde naar een getal (0 als deze niet numeriek is).
- `Cluar.configurationMultilines(parameter)` — hetzelfde, maar converteert regeleinden naar `<br>`.

## Volgende stap

Verken de [Vertalingen](/docs/academy/cluar/translations).