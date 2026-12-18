---
id: custom-urls
title: Niestandardowe adresy URL i hosty
sidebar_label: Niestandardowe adresy URL i hosty
---

## Wprowadzenie

Netuno umożliwia zmianę domyślnych adresów, na przykład:

- Adres interfejsu administracyjnego, `admin`.
- Adres plików publicznych, takich jak obrazy, CSS i JS, `public`.
- Adres usług API REST, `services`.
- Adres endpointu protokołu MCP, `mcp`.

## Adresy URL

W rozwijanej aplikacji przejdź do pliku konfiguracji środowiska. W tym przykładzie użyjemy pliku środowiska programistycznego znajdującego się w:

- 📂 `config/_development.json`

Sprawdź, czy konfiguracja URL już istnieje; jeśli nie, dodaj na końcu pliku konfiguracyjnego (w formacie JSON) parametry konfiguracji URL, na przykład:

```json
{
    ...
    "url": {
        "admin": "/admin/",
        "public": "/public/",
        "services": "/api/",
        "mcp": "/mcp/"
    },
    ...
}
```

#### admin

Określa prefiks adresu URL interfejsu administracyjnego; domyślnie jest to po prostu `/`.

#### public

Określa prefiks adresu URL publicznych plików statycznych, takich jak obrazy, style CSS i kod JavaScript; domyślnie jest to `/public`.

#### services

Określa początkowy adres URL usług sieciowych API REST; domyślnie jest to `/services`.

#### mcp

Określa początkowy adres URL endpointu sieciowego protokołu MCP; domyślnie jest to `/mcp`.

## Hosty

W rozwijanej aplikacji przejdź do pliku konfiguracji środowiska. W tym przykładzie użyjemy pliku środowiska programistycznego znajdującego się w:

- 📂 `config/_development.json`

Sprawdź, czy konfiguracja hosta (domen) już istnieje; jeśli nie, dodaj na końcu pliku konfiguracyjnego (w formacie JSON) parametry konfiguracji hosta, na przykład:

- Jeśli jest tylko jeden host, użyj ciągu znaków jako wartości:

```json
{
    ...
    "host": "moj-projekt.com",
    ...
}
```

- Jeśli jest wiele hostów, użyj tablicy ciągów znaków jako wartości:

```json
{
    ...
    "host": [
        "moj-projekt.com",
        "www.moj-projekt.com"
    ],
    ...
}
```

W ten sposób określasz globalne hosty/domeny aplikacji; każde żądanie z jednym z tych hostów, które dotrze do Netuno, zostanie przetworzone przez aplikację.

Możesz także określić konkretne hosty/domeny dla każdego typu globalnego serwera usług udostępnianego przez Netuno, na przykład:

```json
{
    ...
    "host": {
        "admin": "admin.moj-projekt.com",
        "services": ["api.moj-projekt.com", "services.moj-projekt.com"],
        "mcp": "mcp.moj-projekt.com"
    },
    ...
}
```

Jeśli jest tylko jeden host/domena, użyj wartości typu string; jeśli jest wiele hostów/domen, użyj tablicy ciągów znaków. Oba warianty są obsługiwane.

#### admin

Określa adres domeny lub hosta interfejsu administracyjnego.

#### services

Określa adres domeny lub hosta usług sieciowych API REST.

#### mcp

Określa adres domeny lub hosta endpointu protokołu MCP.

## Podsumowanie

Dostosowywanie adresów URL jest ważne, zarówno aby uczynić je bardziej intuicyjnymi, jak i aby móc uczynić je bardziej złożonymi i zwiększyć bezpieczeństwo.

Powiązanie aplikacji z konkretnymi hostami lub domenami pozwala usprawnić zarządzanie dostępem i udostępnianie.

Na przykład w adresie administracyjnym można umieścić prefiks z sekwencją losowych znaków, dzięki czemu tylko osoba znająca go na pamięć uzyska dostęp do adresu, co utrudnia dostęp i zapobiega atakom.