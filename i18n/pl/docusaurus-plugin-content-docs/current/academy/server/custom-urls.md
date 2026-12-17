---
id: custom-urls
title: Niestandardowe adresy URL i hosty
sidebar_label: Niestandardowe adresy URL i hosty
---

## Wprowadzenie

Netuno umożliwia zmianę domyślnych adresów, na przykład:

- Adresu interfejsu administracyjnego, `admin`.
- Adresu plików publicznych, takich jak obrazy, CSS i JS, `public`.
- Adresu usług API REST, `services`.
- Adresu endpointu protokołu MCP, `mcp`.

## Adresy URL

Przejdź w tworzonej aplikacji do pliku konfiguracji środowiska. W tym przykładzie użyjemy pliku środowiska deweloperskiego znajdującego się w:

- 📂 `config/_development.json`

Sprawdź, czy konfiguracja URL już nie istnieje; jeśli nie, dodaj na końcu pliku konfiguracyjnego (w formacie JSON) parametry konfiguracji URL, na przykład:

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

Definiuje prefiks adresu URL interfejsu administracyjnego; domyślnie jest to tylko `/`.

#### public

Definiuje prefiks adresu URL publicznych plików statycznych, takich jak obrazy, style CSS i kod JavaScript; domyślnie jest to `/public`.

#### services

Definiuje początkowy adres URL usług webowych API REST; domyślnie jest to `/services`.

#### mcp

Definiuje początkowy adres URL endpointu webowego protokołu MCP; domyślnie jest to `/mcp`.

## Hosty

Przejdź w tworzonej aplikacji do pliku konfiguracji środowiska. W tym przykładzie użyjemy pliku środowiska deweloperskiego znajdującego się w:

- 📂 `config/_development.json`

Sprawdź, czy konfiguracja hosta (domen) już nie istnieje; jeśli nie, dodaj na końcu pliku konfiguracyjnego (w formacie JSON) parametry konfiguracji hosta, na przykład:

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

W ten sposób definiuje się globalne hosty/domeny aplikacji; każde żądanie z jednym z tych hostów, które dotrze do Netuno, zostanie przetworzone przez aplikację.

Możesz również zdefiniować hosty/domeny specyficzne dla każdego typu serwera usług globalnych udostępnianego przez Netuno, na przykład:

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

Jeśli jest tylko jeden host/domena, użyj wartości typu string; jeśli jest wiele hostów/domen, użyj tablicy ciągów znaków — oba warianty są obsługiwane.

#### admin

Definiuje adres domeny lub hosta dla adresu interfejsu administracyjnego.

#### services

Definiuje adres domeny lub hosta dla adresu usług webowych API REST.

#### mcp

Definiuje adres domeny lub hosta dla adresu endpointu protokołu MCP.

## Podsumowanie

Dostosowanie adresów URL jest ważne, zarówno aby uczynić je bardziej intuicyjnymi, jak i aby móc uczynić je bardziej złożonymi i zwiększyć bezpieczeństwo.

A powiązanie aplikacji z określonymi hostami lub domenami pozwala poprawić zarządzanie dostępem i udostępnianie

Na przykład w adresie administracyjnym można umieścić prefiks z losową sekwencją znaków; wtedy tylko ktoś, kto zna go na pamięć, uzyska dostęp do adresu, co utrudnia dostęp i zapobiega atakom.