---
sidebar_position: 12
id: permissions
title: Uprawnienia
sidebar_label: Uprawnienia
---

Jak dostęp do backoffice jest kontrolowany przez role i organizacje.

## Wprowadzenie

CLUAR kontroluje dostęp do backoffice za pomocą **ról** (grup) przypisanych osobom w obrębie **organizacji**. Każda usługa REST serwera jest klasyfikowana do kategorii dostępu i tylko osoba z odpowiednią rolą, w odpowiedniej organizacji, może jej użyć.

## Role

Istnieje 5 wstępnie utworzonych ról (`user_group`):

| Kod | Nazwa |
|---|---|
| `administrator` | Administrator |
| `editor` | Edytor |
| `author` | Autor |
| `contributor` | Współpracownik |
| `subscriber` | Subskrybent |

:::info Nie wszystkie role mają jeszcze przypisane uprawnienia
Obecnie tylko **Administrator** i **Edytor** mają faktyczny dostęp do czegokolwiek — to jedyne role wymienione w regułach dostępu (patrz niżej). Autor, Współpracownik i Subskrybent istnieją już jako opcje w formularzu, ale nie mają jeszcze skonfigurowanego żadnego dostępu; przypisanie komuś jednej z tych ról nie daje obecnie dostępu do niczego w backoffice.
:::

## Organizacja

Osoba ma rolę tylko **w kontekście organizacji** — powiązanie tworzy się w `Organizacja > Członkowie` (`organization_people`), łącząc Osobę + Organizację + Rolę.

Obecnie istnieje tylko jedna organizacja o kodzie `admins` i to w niej sprawdzane są wszystkie uprawnienia. Encja `organization` obsługuje hierarchię (`parent_id`, organizacje „nadrzędne”), ale ta hierarchia nie jest jeszcze używana w obecnych regułach uprawnień — wszystkie sprawdzenia wskazują bezpośrednio na organizację `admins`.

## Pierwszy dostęp do trybu edycji

CLUAR rozróżnia dwa różne miejsca, w których można się zalogować:

- **Backoffice Netuno** (port `9000` w środowisku deweloperskim) — to tam zarządza się bezpośrednio użytkownikami Netuno (`netuno_user`, para: nazwa użytkownika i hasło) i wszystkimi encjami, w tym Osobą i Role.
- **Obszar Zastrzeżony** samej strony internetowej (`/login`, port `3000` w środowisku deweloperskim) — to tam redaktor treści loguje się na co dzień, aby uzyskać dostęp do trybu edycji stron.

Aby wejść do Obszaru Zastrzeżonego i mieć dostępny tryb edycji, potrzebny jest użytkownik Netuno z loginem powiązany z **Osobą**, przypisaną do organizacji `admins` z rolą **Administrator** lub **Edytor** (patrz [Organizacja](#organizacja) powyżej).

### Domyślny użytkownik

Plik `server/setup/030-people.js` w CLUAR domyślnie tworzy już Osobę „admin” powiązaną z użytkownikiem Netuno o `id: 2`, a `server/setup/050-organization_people.js` łączy tę Osobę z organizacją `admins` z rolą **Administrator** — czyli ten użytkownik od razu ma pełny dostęp.

Login tego domyślnego użytkownika to:

```
użytkownik: admin
hasło: admin
```

Z tymi poświadczeniami można od razu wejść do Obszaru Zastrzeżonego (`/login`) jako Administrator — bez konieczności wykonywania najpierw żadnego dodatkowego kroku w backoffice Netuno.

:::info Zmień domyślne hasło w produkcji
`admin`/`admin` to znane i przewidywalne poświadczenie. Zanim strona trafi na produkcję, zmień hasło tego użytkownika (lub utwórz nowego Administratora i dezaktywuj tego).
:::

### Tworzenie nowych użytkowników

Istnieją dwie możliwe ścieżki:

**Przez Obszar Zastrzeżony (zalecane):** w `Użytkownicy > Utwórz użytkownika` jeden formularz prosi o imię, nazwę użytkownika, hasło, e-mail, Organizację i Rolę — i tworzy wszystko naraz: użytkownika Netuno, Osobę (już powiązaną z tym użytkownikiem) oraz powiązanie z wybraną organizacją/rolą. Nie trzeba przechodzić przez backoffice Netuno.

**Tylko przez backoffice Netuno:** ponieważ backoffice daje bezpośredni dostęp do wszystkich encji, można też wykonać te same 3 kroki ręcznie, nie wychodząc z niego:

1. Utwórz użytkownika Netuno (`netuno_user`) z wybraną nazwą użytkownika i hasłem.
2. Utwórz **Osobę**, powiązaną z tym użytkownikiem Netuno.
3. W `Organizacja > Członkowie` powiąż tę Osobę z organizacją `admins`, z rolą Administrator lub Edytor.

W obu przypadkach utworzona osoba może od razu zalogować się do `/login` i uzyskać dostęp do trybu edycji.

## Jak stosowane są uprawnienia

Każda usługa serwera jest klasyfikowana do jednej z tych kategorii, zdefiniowanych w `server/core/cluar.permission.*`:

| Kategoria | Kto ma dostęp | Przykłady |
|---|---|---|
| **Publiczne** | Każdy, bez logowania | Kontakt, awatar, logowanie |
| **Zarządzanie treścią** | Administrator + Edytor | Strony, wersje, komponenty, słownik, akcje |
| **Administracja stroną** | Tylko Administrator | Ustawienia, języki, synchronizacja |
| **Zarządzanie dostępem** | Tylko Administrator | Organizacje, osoby, użytkownicy |

Każda usługa, która nie jest wymieniona w żadnej z tych kategorii, jest **domyślnie odmawiana** — to celowa decyzja w kodzie (wprost skomentowana w pliku), aby zapomnienie o sklasyfikowaniu nowej usługi skutkowało blokadą, a nie przypadkowym wolnym dostępem.

:::info Uprawnienia nie są stosowane w środowisku deweloperskim
W środowisku `dev` plik `cluar.permission.*` zwalnia wszystkie usługi od samego początku, przed jakąkolwiek weryfikacją — czyli **uprawnienia są naprawdę stosowane tylko w produkcji/stagingu**. Przy testowaniu lokalnie każdy zalogowany użytkownik ma dostęp do wszystkiego, niezależnie od roli.
:::

## Interfejs: menu również filtruje według uprawnień

Oprócz blokady na serwerze, menu boczne Obszaru Zastrzeżonego (`website/src/components/SideMenu`) również filtruje widoczne pozycje zgodnie z rolą zalogowanej osoby — aby nie pokazywać opcji, których nie miałaby ona uprawnień użyć.

:::info Utrzymuj obie listy zsynchronizowane
Lista „kto może co widzieć” w `SideMenu` jest ręcznie utrzymywana w zgodzie z `cluar.permission.*`, `cluar.permission.*` i `cluar.permission.*` z `cluar.permission.*` — to dwie osobne listy, jedna we frontendzie, druga w backendzie. Po dodaniu nowej chronionej usługi trzeba zaktualizować obie; zmiana tylko serwera ukrywa błąd (menu nadal pokazuje opcję, która w praktyce zostanie odrzucona), a zmiana tylko menu tak naprawdę niczego nie chroni.
:::

## Jak chronić nową usługę

1. Utwórz usługę normalnie w `server/services/`.
2. Dodaj ścieżkę usługi (`path/method`) do właściwej listy w `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` lub `cluar.permission.*` — zależnie od tego, kto ma móc jej używać. Jeśli jest publiczna, dodaj do `cluar.permission.*`.
3. Jeśli usługa ma odpowiadającą pozycję w menu Obszaru Zastrzeżonego, zaktualizuj także `SideMenu`, aby filtr zgadzał się z rzeczywistym uprawnieniem.