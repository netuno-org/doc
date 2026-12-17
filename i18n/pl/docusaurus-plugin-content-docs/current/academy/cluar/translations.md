---
sidebar_position: 10
id: translations
title: Tłumaczenia
sidebar_label: Tłumaczenia
---

Jak tłumaczyć stałe teksty interfejsu witryny.

## Wprowadzenie

**Słowniki** to system tłumaczeń stałych tekstów interfejsu witryny — etykiet, komunikatów, tekstów przycisków — rzeczy, które nie są treścią strony, ale tekstem „wbudowanym” w kod, a mimo to muszą istnieć w każdym języku.

Obejmuje dwa formularze w backoffice:

- **Wpis** (`translation_entry`)
- **Słownik** (`translation`)

## Wpis

Definiuje „klucz” tłumaczenia — **Kod** (`code`, używany w kodzie do pobrania wartości) i **Opis**. Np. wpis `formularz-kontakt-sukces`, używany dla komunikatu sukcesu formularza kontaktowego (to dokładnie ten, który pojawia się w [`ContactForm`](/docs/academy/cluar/components/functionality) Funkcjonalności).

## Słownik

To **przetłumaczona wartość** Wpisu dla określonego **Języka** (`language_id`) — pole **Wartość** (`value`, akceptuje HTML).

:::info Brak wartości ogólnej/bez języka
W przeciwieństwie do [Ustawień](/docs/academy/cluar/settings), Słownik **nie ma** mechanizmu fallback bez języka — każdy Wpis wymaga Wartości zdefiniowanej jawnie dla każdego języka, w którym jest używany. Jeśli brakuje tłumaczenia w danym języku, wyświetlanym tekstem jest sam kod Wpisu (np. `formularz-kontakt-sukces`), a nie wartość ogólna.
:::

## Programistycznie

Klasa `website/src/common/Cluar.js` udostępnia funkcje do odczytywania wpisów słownika; wszystkie zwracają kod wpisu jako wynik, jeśli nie ma tłumaczenia (przydatne do zauważenia brakujących tłumaczeń):

- `Cluar.translation(wpis)` — pobiera przetłumaczoną wartość w bieżącym języku, tak jak została zapisana (może zawierać HTML).
- `Cluar.plainTranslation(wpis)` — to samo, ale usuwa znaczniki `<p>` i `<br>`. Jest najczęściej używana w etykietach interfejsu (przyciski, pola formularzy, powiadomienia).
- `Cluar.plainTitle(wpis)` — to samo, ale usuwa tylko znaczniki `<p>`.
- `Cluar.plainHTML(wpis)` — usuwa wszystkie znaczniki HTML.
- `Cluar.translationNoParagraph(wpis)` — usuwa tylko znaczniki `<p>` (odpowiednik `plainTitle`).

## Następny krok

Zapoznaj się z [Szablonami](/docs/academy/cluar/templates).