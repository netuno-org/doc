---
sidebar_position: 9
id: settings
title: Ustawienia
sidebar_label: Ustawienia
---

System parametrów klucz/wartość zarządzanych przez edytor treści, bez konieczności pisania kodu.

## Wprowadzenie

**Ustawienia** to system parametrów klucz/wartość, zarządzanych przez edytor treści w backoffice — przeznaczony dla wartości witryny, które często się zmieniają lub różnią się w zależności od języka (np. numer telefonu, adres, linki do sieci społecznościowych, obraz logo), bez konieczności modyfikowania kodu.

Obejmuje trzy formularze w backoffice:

- **Typ** (`configuration_parameter_type`)
- **Parametr** (`configuration_parameter`)
- **Konfiguracja** (`configuration`)

## Typ

Określa, jaki typ wartości akceptuje Parametr. Składa się tylko z pól **Kod** (`code`) i **Nazwa** (`name`). Domyślnie są już utworzone:

| Kod | Nazwa |
|---|---|
| `boolean` | Wartość logiczna |
| `number` | Liczba |
| `image` | Obraz |
| `color` | Kolor |
| `text` | Tekst |
| `html` | HTML |

## Parametr

Definiuje „klucz” konfiguracji — **Kod** (`code`, używany w kodzie do pobrania wartości), **Opis** i **Typ** (jeden z powyższych typów). Np. parametr `numer-telefonu` typu Tekst.

## Konfiguracja

Jest to **wartość** Parametru dla określonego **Języka** — **Wartość** (`value`, tekst) lub **Obraz** (`value_img`), w zależności od typu parametru.

### Wartości bez języka (ogólny fallback)

Jeśli pole **Język** w Konfiguracji pozostanie puste, ta wartość będzie używana jako **fallback dla wszystkich języków**, które nie mają własnej wartości zdefiniowanej dla tego parametru. Pozwala to uniknąć duplikowania tej samej wartości (np. numeru telefonu, który jest taki sam we wszystkich językach) osobno dla każdego języka — definiuje się ją tylko raz, bez powiązanego języka, a wartość specyficzną dla języka ustawia się tylko wtedy, gdy jest ona rzeczywiście inna.

## Programowo

Klasa `website/src/common/Cluar.js` udostępnia funkcje do odczytu konfiguracji:

- `Cluar.configuration(parametr)` — pobiera wartość parametru w bieżącym języku; jeśli nie ma wartości dla tego języka, używa wartości bez języka (fallback); jeśli nie ma żadnej z nich, zwraca samą nazwę parametru (przydatne do szybkiego zauważenia brakującej konfiguracji).
- `Cluar.configurationNumber(parametr)` — analogicznie, ale konwertuje wartość na liczbę (0, jeśli nie jest liczbowa).
- `Cluar.configurationMultilines(parametr)` — analogicznie, ale zamienia znaki nowej linii na `<br>`.

## Następny krok

Zapoznaj się z [Tłumaczeniami](/docs/academy/cluar/translations).