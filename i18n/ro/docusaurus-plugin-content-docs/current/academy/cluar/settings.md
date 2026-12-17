---
sidebar_position: 9
id: settings
title: Setări
sidebar_label: Setări
---

Sistemul de parametri cheie/valoare gestionat de editorul de conținut, fără a fi nevoie de cod.

## Introducere

**Setările** reprezintă un sistem de parametri cheie/valoare, gestionat de editorul de conținut din backoffice — gândit pentru valorile site-ului care se schimbă frecvent sau variază în funcție de limbă (de ex.: număr de telefon, adresă, linkuri de rețele sociale, o imagine cu logo), fără a fi nevoie să modifici codul.

Implică trei formulare în backoffice:

- **Tip** (`configuration_parameter_type`)
- **Parametru** (`configuration_parameter`)
- **Configurare** (`configuration`)

## Tip

Definește ce tip de valoare acceptă un Parametru. Are doar **Cod** (`code`) și **Nume** (`name`). Următoarele sunt deja create implicit:

| Cod | Nume |
|---|---|
| `boolean` | Boolean |
| `number` | Număr |
| `image` | Imagine |
| `color` | Culoare |
| `text` | Text |
| `html` | HTML |

## Parametru

Definește o „cheie” de configurare — **Cod** (`code`, folosit în cod pentru a prelua valoarea), **Descriere** și **Tipul** (care dintre tipurile de mai sus). De ex.: un parametru `numar-telefon`, de tip Text.

## Configurare

Este **valoarea** unui Parametru, pentru o anumită **Limbă** — **Valoare** (`value`, text) sau **Imagine** (`value_img`), în funcție de tipul parametrului.

### Valori fără limbă (fallback generic)

Dacă câmpul **Limbă** al unei Configurări rămâne necompletat, acea valoare va fi folosită ca **fallback pentru toate limbile** care nu au o valoare proprie definită pentru acel parametru. Acest lucru evită duplicarea aceleiași valori (de ex.: un număr de telefon care este identic în toate limbile) în fiecare limbă separat — se definește o singură dată, fără limbă asociată, și se definește o valoare specifică pe limbă doar acolo unde este într-adevăr diferită.

## Programatic

Clasa `website/src/common/Cluar.js` oferă funcții pentru citirea configurărilor:

- `Cluar.configuration(parametru)` — obține valoarea unui parametru în limba curentă; dacă nu există o valoare pentru acea limbă, folosește valoarea fără limbă (fallback); dacă nu există niciuna dintre cele două, returnează numele parametrului însuși (util pentru a observa rapid o configurare lipsă).
- `Cluar.configurationNumber(parametru)` — la fel, dar convertește valoarea într-un număr (0 dacă nu este numerică).
- `Cluar.configurationMultilines(parametru)` — la fel, dar convertește întreruperile de linie în `<br>`.

## Pasul următor

Explorează [Traducerile](/docs/academy/cluar/translations).