---
sidebar_position: 10
id: translations
title: Tłumaczenia
sidebar_label: Tłumaczenia
---

Jak tłumaczyć stałe teksty interfejsu strony internetowej.

## Wprowadzenie

**Słowniki** to system tłumaczeń stałych tekstów interfejsu strony internetowej — etykiet, komunikatów, tekstów przycisków — rzeczy, które nie są treścią strony, ale tekstem „osadzonym” w kodzie i który mimo to musi istnieć w każdym języku.

Obejmuje dwa formularze w backoffice:

- **Wpis** (`translation_entry`)
- **Słownik** (`translation`)

## Wpis

Definiuje „klucz” tłumaczenia — **Kod** (`code`, używany w kodzie do pobrania wartości) i **Opis**. Np.: wpis `sukces-formularza-kontaktowego`, używany dla komunikatu sukcesu formularza kontaktowego (to właśnie on pojawia się w [`ContactForm`](/docs/academy/cluar/components/functionality) Funkcjonalności).

## Słownik

Jest to **przetłumaczona wartość** Wpisu, dla określonego **Języka** (`language_id`) — pole **Wartość** (`value`, akceptuje HTML).

:::info Brak wartości ogólnej/brak języka
W przeciwieństwie do [Ustawień](/docs/academy/cluar/settings), Słownik **nie ma** mechanizmu fallback bez języka — każdy Wpis wymaga wartości zdefiniowanej jawnie dla każdego języka, w którym jest używany. Jeśli brakuje tłumaczenia w danym języku, wyświetlanym tekstem jest sam kod Wpisu (np.: `sukces-formularza-kontaktowego`), a nie wartość ogólna.
:::

## Programowo

Klasa `website/src/common/Cluar.js` udostępnia funkcje do odczytywania wpisów słownika, wszystkie zwracają kod wpisu jako wynik, jeśli nie ma tłumaczenia (przydatne do zauważenia brakujących tłumaczeń):

- `Cluar.translation(wpis)` — pobiera przetłumaczoną wartość w bieżącym języku, tak jak została zapisana (może zawierać HTML).
- `Cluar.plainTranslation(wpis)` — tak samo, ale usuwa znaczniki `<p>` i `<br>`. Jest najczęściej używana w etykietach interfejsu (przyciski, pola formularzy, powiadomienia).
- `Cluar.plainTitle(wpis)` — tak samo, ale usuwa tylko znaczniki `<p>`.
- `Cluar.plainHTML(wpis)` — usuwa wszystkie znaczniki HTML.
- `Cluar.translationNoParagraph(wpis)` — usuwa tylko znaczniki `<p>` (odpowiednik `plainTitle`).

## Następny krok

Zapoznaj się z [Szablonami](/docs/academy/cluar/templates).