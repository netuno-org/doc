---
sidebar_position: 2
id: apps
title: Aplikacje
---

Netuno jest serwerem wielu aplikacji i dystrybuuje dostęp do aplikacji poprzez domeny i subdomeny.

Wiele aplikacji webowych może być publicznych lub prywatnych, ponieważ Netuno realizuje budowę backoffice'ów. Dlatego z reguły aplikacje zawsze mają dostęp prywatny, ale interfejs publiczny jest opcjonalny.

Podczas tworzenia wielu aplikacji w Netuno mogą być one rozdzielone lub sprzężone na poziomie bazy danych.

Oznacza to, że możemy współdzielić tę samą bazę danych przez wiele aplikacji lub mieć oddzielne bazy danych dla każdej aplikacji.

## Folder aplikacji

Aplikacje znajdują się w folderze `apps` w katalogu głównym Netuno.

To tutaj znajdują się wszystkie aplikacje, z których Netuno może korzystać.

Kiedy tworzymy nową aplikację za pomocą polecenia:

- `./netuno app`

W folderze `apps` tworzony jest folder o nazwie aplikacji, który zawiera całą strukturę aplikacji.

Kiedy trzeba użyć istniejącej aplikacji, na przykład takiej dostępnej w GIT, należy ją sklonować do folderu `apps`.

## Aplikacje zewnętrzne

Netuno pozwala mieć aplikacje poza folderem `apps`.

Aby skonfigurować aplikację zewnętrzną, należy utworzyć plik `nazwa-aplikacji.json` w folderze `apps`.

W tym pliku JSON musi znajdować się obiekt z kluczem `home` i ścieżką do folderu, w którym znajduje się aplikacja zewnętrzna.

> Może to być ścieżka bezwzględna, względna; zwykle każdy sposób zdefiniowania ścieżki działa, pod warunkiem że
> ścieżka jest poprawna.

Przykład z pełną ścieżką:

```json title="apps/moja_aplikacja.json"
{
  "home": "/home/user/projekty/moja_aplikacja"
}
```

Przykład ze ścieżką względną od folderu `apps`:

```json title="apps/klient.json"
{
  "home": "../../../Rozwój/klient"
}
```

Przykład ze specjalnym skrótem w ścieżce, względem folderu głównego użytkownika:

```json title="apps/moja_aplikacja.json"
{
  "home": "~/Projekty/MojaAplikacja"
}
```

W pliku JSON można nadpisać dowolną konfigurację aplikacji; dodaj do obiektu JSON konfigurację aplikacji, którą chcesz zmienić.

## Adres aplikacji

Netuno automatycznie dystrybuuje dostęp do aplikacji poprzez domenę i subdomenę.

Kiedy do Netuno przychodzi żądanie, domena jest przetwarzana w następujący sposób:

- `http://`**moja-aplikacja-subdomena**`.moja-domena.org/`

Netuno sprawdza do pierwszej kropki, czy istnieje aplikacja o tej nazwie.

> Znak `-` (myślnik) w subdomenie jest automatycznie zastępowany przez `_` (podkreślenie) w nazwie aplikacji.
>
> Ponieważ `-` (myślnik) nie jest poprawnym znakiem w nazwie aplikacji, a `_` (podkreślenie) nie jest poprawnym znakiem w domenie.
>
> Ta adaptacja jest zatem wykonywana automatycznie wewnętrznie w Netuno.

Jeśli istnieje aplikacja o tej nazwie, to ona będzie aplikacją, która otrzyma żądanie.

Jeśli nie istnieje żadna aplikacja o tej nazwie, żądanie zostanie przekazane do aplikacji domyślnej (_default_).

Ta rozdzielczość domen działa również w przypadku sub-subdomeny, na przykład:

- `http://`**moja-aplikacja-sub-subdomena**`.subdomena.moja-domena.org/`

Czyli do pierwszej kropki określa się, która aplikacja otrzyma żądanie do przetworzenia.

Netuno pozwala również zdefiniować dokładny adres z domeną dla aplikacji; wystarczy zdefiniować dokładny adres, pod którym aplikacja będzie działać.

Dzięki konfiguracji `host` i `url` w aplikacjach można dostosować adresy, zobacz więcej na ten temat:

- [Dostosowywanie adresów URL](/docs/academy/server/custom-urls)

> Korzystanie z automatycznego sposobu przetwarzania domen pozwala aplikacjom działać w zdecydowanej większości przypadków, jednak jeśli mimo to zdarzają się sytuacje wymagające całkowicie innego i specyficznego adresu do działania aplikacji, należy go zdefiniować w jej konfiguracji.

## Aplikacje rozdzielone na wielu bazach danych

Gdy mamy do czynienia z aplikacjami o całkowicie różnych zakresach, nie ma sensu, aby współdzieliły tę samą bazę danych.

Wyobraź sobie, że masz jedną aplikację do wysyłania newsletterów, drugą do zarządzania książkami i kolejną do zarządzania dostawami, przy czym żadna z nich nie potrzebuje informacji przechowywanych w innej aplikacji; są całkowicie niezależne.

Tak więc nie ma powodu, aby współdzieliły tę samą bazę danych; zamiast tego każda powinna mieć własną bazę danych:

![Aplikacje rozdzielone.](/docs/assets/business/apps-db-pt-desacopladas.svg "Aplikacje rozdzielone.")

W ten sposób żadna aplikacja nie zna informacji przechowywanych w innych aplikacjach, a całe jej działanie jest niezależne od pozostałych istniejących aplikacji.

## Aplikacje sprzężone w tej samej bazie danych

Gdy pracujemy z aplikacjami, które muszą współdzielić informacje i może występować duża ilość danych, współdzielenie bazy danych jest najbardziej opłacalnym rozwiązaniem pod względem wydajności, ale nie jest najlepszym rozwiązaniem pod względem bezpieczeństwa i integralności danych.

Dlatego ze względów bezpieczeństwa i integralności zwykle tworzone są duże aplikacje webowe, w których wszystko jest scentralizowane w złożonej aplikacji korzystającej z własnej, wyłącznej bazy danych; jeśli aplikacja potrzebuje danych zewnętrznych, może zintegrować się z innymi bazami danych i usługami webowymi, jeśli to konieczne.

W tym przypadku Netuno zapewnia już wszystkie środki do tworzenia tego typu aplikacji, ale oferuje również dobre rozwiązanie dla aplikacji ze współdzieloną bazą danych.

Ponieważ głównym problemem jest bezpieczeństwo i integralność danych, w Netuno, gdy kilka aplikacji korzysta z tej samej bazy danych, są one automatycznie ograniczone do swoich tabel powiązanych z ich formularzami.

Pozwala to na współdzielenie formularza, a co za tym idzie jego tabeli, z innymi aplikacjami sprzężonymi w bazie danych.

Wyobraź sobie scenariusz, w którym masz jedną aplikację do zarządzania klientami, drugą do zarządzania dostawcami i kolejną do fakturowania, ponieważ będziesz mieć zarówno faktury od dostawców do zapłaty, jak i faktury od klientów do odbioru.

Aplikacja klientów nie powinna współdzielić danych z aplikacją dostawców; są to odrębne aplikacje.

Ale aplikacja fakturowania musi integrować się z obiema aplikacjami, aby uzyskać dane z aplikacji klientów i dostawców, aby móc powiązać faktury i zarządzać windykacją oraz płatnościami w różnych sytuacjach.

![Aplikacje sprzężone.](/docs/assets/business/apps-db-pt-acopladas.svg "Aplikacje sprzężone.")

Aby zapewnić, że aplikacje nie zakłócają wrażliwych danych innych aplikacji, zaleca się również stosowanie oddzielnego dostępu do bazy danych dla każdej aplikacji, a także można kontrolować ich dostęp do tabel za pośrednictwem bazy danych, aby zapewnić brak niepożądanych zakłóceń.

Poza tym Netuno realizuje kontrolę, aby oddzielić to, co należy do jednej aplikacji od drugiej, a także to, co jest między nimi współdzielone.