---
sidebar_position: 2
id: apps
title: Aplikacje
---

Netuno to serwer wielu aplikacji, który dystrybuuje dostęp do aplikacji za pośrednictwem domen i subdomen.

Wiele aplikacji webowych może być zarówno publicznych, jak i prywatnych, ponieważ Netuno służy do budowy backoffice'ów. Z reguły aplikacje mają zawsze dostęp prywatny, natomiast interfejs publiczny jest opcjonalny.

Podczas tworzenia wielu aplikacji w Netuno mogą one być zarówno rozdzielone, jak i połączone na poziomie bazy danych.

Oznacza to, że możemy współdzielić tę samą bazę danych przez wiele aplikacji albo mieć oddzielne bazy danych dla każdej aplikacji.

## Katalog aplikacji

Aplikacje znajdują się w katalogu `apps` w katalogu głównym Netuno.

To tutaj znajdują się wszystkie aplikacje, których Netuno może używać.

Gdy tworzymy nową aplikację za pomocą polecenia:

- `./netuno app`

W katalogu `apps` tworzony jest katalog o nazwie aplikacji, który zawiera całą strukturę aplikacji.

Gdy trzeba użyć istniejącej aplikacji, na przykład aplikacji dostępnej w GIT, należy sklonować ją do katalogu `apps`.

## Aplikacje zewnętrzne

Netuno pozwala na umieszczanie aplikacji poza katalogiem `apps`.

Aby skonfigurować aplikację zewnętrzną, należy utworzyć plik `nazwa-aplikacji.json` w katalogu `apps`.

Ten plik JSON powinien zawierać obiekt z kluczem `home` oraz ścieżką do katalogu, w którym znajduje się aplikacja zewnętrzna.

> Może to być ścieżka bezwzględna lub względna; zazwyczaj każdy sposób określenia ścieżki działa, pod warunkiem że
> ścieżka jest poprawna.

Przykład z pełną ścieżką:

```json title="apps/moja_aplikacja.json"
{
  "home": "/home/użytkownik/projekty/moja_aplikacja"
}
```

Przykład ze ścieżką względną od katalogu `apps`:

```json title="apps/klient.json"
{
  "home": "../../../Programowanie/klient"
}
```

Przykład ze specjalnym skrótem w ścieżce, względnym do katalogu głównego użytkownika:

```json title="apps/moja_aplikacja.json"
{
  "home": "~/Projekty/MojaAplikacja"
}
```

W pliku JSON można nadpisać dowolną konfigurację aplikacji; wystarczy dodać do obiektu JSON konfigurację aplikacji, którą chce się zmienić.

## Adres aplikacji

Netuno automatycznie dystrybuuje dostęp do aplikacji za pośrednictwem domeny i subdomeny.

Gdy do Netuno trafia żądanie, domena jest przetwarzana w następujący sposób:

- `http://`**moja-aplikacja-subdomena**`.moja-domena.org/`

Netuno sprawdza do pierwszej kropki, czy istnieje aplikacja o tej nazwie.

> Znak `-` (myślnik) w subdomenie jest automatycznie zastępowany przez `_` (podkreślnik) w nazwie aplikacji.
> 
> Ponieważ `-` (myślnik) nie jest poprawnym znakiem w nazwie aplikacji, a `_` (podkreślnik) nie jest poprawnym znakiem w domenie.
> 
> Ta adaptacja jest zatem wykonywana automatycznie wewnątrz Netuno.

Jeśli istnieje aplikacja o tej nazwie, to właśnie ona otrzyma żądanie.

Jeśli nie istnieje żadna aplikacja o tej nazwie, żądanie zostanie przekazane do aplikacji domyślnej (_default_).

Ta rozdzielczość domen działa również w przypadku sub-subdomeny, na przykład:

- `http://`**moja-aplikacja-sub-subdomena**`.subdomena.moja-domena.org/`

Czyli do pierwszej kropki jest określane, która aplikacja otrzyma żądanie do przetworzenia.

Netuno pozwala również zdefiniować dokładny adres z domeną dla aplikacji; wystarczy określić, pod jakim dokładnym adresem aplikacja będzie działać.

Dzięki konfiguracji `host` i `url` w aplikacjach można dostosować adresy; więcej na ten temat znajdziesz w:

- [Dostosowywanie adresów URL](/docs/academy/server/custom-urls)

> Automatyczny sposób przetwarzania domen pozwala na działanie aplikacji w zdecydowanej większości przypadków. Jeśli jednak wystąpią sytuacje wymagające zupełnie innego, specyficznego adresu dla działania aplikacji, należy zdefiniować go w jej konfiguracji.

## Aplikacje rozdzielone na wielu bazach danych

Gdy aplikacje mają zupełnie różne zakresy, nie ma sensu, aby współdzieliły tę samą bazę danych.

Wyobraź sobie, że masz aplikację do wysyłania newslettera, inną do zarządzania książkami i jeszcze inną do zarządzania dostawami, przy czym żadna z nich nie potrzebuje informacji przechowywanych w innej aplikacji — są one całkowicie niezależne.

Nie ma więc powodu, aby współdzieliły tę samą bazę danych; każda powinna mieć własną bazę danych:

![Aplikacje rozdzielone.](/docs/assets/business/apps-db-pt-desacopladas.svg "Aplikacje rozdzielone.")

W ten sposób żadna aplikacja nie zna informacji przechowywanych w innych aplikacjach, a całe jej działanie jest niezależne od pozostałych aplikacji.

## Aplikacje połączone w tej samej bazie danych

Gdy pracujemy z aplikacjami, które muszą współdzielić informacje i może występować duża ilość danych, współdzielenie bazy danych jest najbardziej wykonalnym rozwiązaniem pod względem wydajności, ale nie jest najlepszym rozwiązaniem pod względem bezpieczeństwa i integralności danych.

Dlatego ze względów bezpieczeństwa i integralności zwykle tworzy się duże aplikacje webowe, w których wszystko jest scentralizowane w jednej złożonej aplikacji korzystającej z wyłącznej bazy danych; jeśli aplikacja potrzebuje danych zewnętrznych, może zintegrować się z innymi bazami danych i usługami webowymi, jeśli jest to konieczne.

W tym przypadku Netuno zapewnia już wszystkie środki do tworzenia tego typu aplikacji, ale oferuje również dobre rozwiązanie dla aplikacji współdzielących bazę danych.

Ponieważ głównym problemem jest bezpieczeństwo i integralność danych, w Netuno gdy kilka aplikacji używa tej samej bazy danych, są one automatycznie ograniczone do swoich tabel powiązanych z ich formularzami.

Pozwala to współdzielić formularz, a w konsekwencji jego tabelę, z innymi aplikacjami połączonymi w tej samej bazie danych.

Wyobraź sobie scenariusz, w którym masz aplikację do zarządzania klientami, inną do zarządzania dostawcami i jeszcze inną do fakturowania, ponieważ będziesz mieć zarówno faktury dostawców do zapłaty, jak i faktury klientów do otrzymania.

Aplikacja klientów nie powinna współdzielić danych z aplikacją dostawców — są to odrębne aplikacje.

Jednak aplikacja do fakturowania musi integrować się z obiema aplikacjami, aby uzyskać dane z aplikacji klientów i dostawców, powiązać faktury oraz zarządzać należnościami i płatnościami w różnych sytuacjach.

![Aplikacje połączone.](/docs/assets/business/apps-db-pt-acopladas.svg "Aplikacje połączone.")

Aby zapewnić, że aplikacje nie ingerują w wrażliwe dane innych aplikacji, zaleca się również stosowanie różnych dostępów do bazy danych dla każdej aplikacji; można też kontrolować za pośrednictwem bazy danych ich dostęp do tabel, aby zapewnić brak niepożądanej ingerencji.

Poza tym Netuno sprawuje kontrolę, aby oddzielić to, co należy do jednej aplikacji lub drugiej, a także to, co jest między nimi współdzielone.