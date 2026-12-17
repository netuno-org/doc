---
sidebar_position: 9
id: settings
title: Instellingen
sidebar_label: Instellingen
---

Het systeem van sleutel/waarde-parameters die door de contenteditor worden beheerd, zonder code nodig te hebben.

## Inleiding

**Instellingen** is een systeem van sleutel/waarde-parameters die door de contenteditor in de backoffice worden beheerd — bedoeld voor websitewaarden die regelmatig veranderen of per taal verschillen (bijv. telefoonnummer, adres, links naar sociale netwerken, een logo-afbeelding), zonder code aan te raken.

Het omvat drie formulieren in de backoffice:

- **Type** (`configuration_parameter_type`)
- **Parameter** (`configuration_parameter`)
- **Configuratie** (`configuration`)

## Type

Bepaalt welk type waarde een Parameter accepteert. Het heeft alleen **Code** (`code`) en **Naam** (`name`). Ze worden standaard al aangemaakt:

| Code | Naam |
|---|---|
| `boolean` | Booleaans |
| `number` | Nummer |
| `image` | Afbeelding |
| `color` | Kleur |
| `text` | Tekst |
| `html` | HTML |

## Parameter

Bepaalt een configuratie-"sleutel" — **Code** (`code`, gebruikt in de code om de waarde op te halen), **Beschrijving** en het **Type** (welk van de bovenstaande typen). Bijv. een parameter `telefoonnummer`, van het type Tekst.

## Configuratie

Is de **waarde** van een Parameter, voor een bepaald **Taal** — **Waarde** (`value`, tekst) of **Afbeelding** (`value_img`), afhankelijk van het type van de parameter.

### Waarden zonder taal (algemene fallback)

Als het veld **Taal** van een Configuratie leeg blijft, wordt die waarde gebruikt als **fallback voor alle talen** die geen eigen waarde voor die parameter hebben gedefinieerd. Dit voorkomt dat dezelfde waarde (bijv. een telefoonnummer dat in alle talen gelijk is) per taal afzonderlijk moet worden gedupliceerd — je definieert deze één keer, zonder gekoppelde taal, en definieert alleen een taalspecifieke waarde waar die echt verschilt.

## Programmatisch

De klasse `website/src/common/Cluar.js` biedt functies om instellingen te lezen:

- `Cluar.configuration(parameter)` — haalt de waarde van een parameter op in de huidige taal; als er geen waarde voor die taal is, gebruikt het de waarde zonder taal (fallback); als geen van beide bestaat, retourneert het de parameternaam zelf (handig om snel een ontbrekende instelling op te merken).
- `Cluar.configurationNumber(parameter)` — hetzelfde, maar converteert de waarde naar een nummer (0 als deze niet numeriek is).
- `Cluar.configurationMultilines(parameter)` — hetzelfde, maar converteert regeleinden naar `<br>`.

## Volgende stap

Verken de [Vertalingen](/docs/academy/cluar/translations).