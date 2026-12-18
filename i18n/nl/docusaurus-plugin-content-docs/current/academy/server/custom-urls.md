---
id: custom-urls
title: Aangepaste URL's en hosts
sidebar_label: Aangepaste URL's en hosts
---

## Introductie

Netuno maakt het mogelijk de standaardadressen te wijzigen, bijvoorbeeld:

- Het adres van de beheerinterface, `admin`.
- Het adres van openbare bestanden, zoals afbeeldingen, CSS en JS, `public`.
- Het adres van de REST API-services, `services`.
- Het adres van het endpoint van het MCP-protocol, `mcp`.

## URL's

Navigeer binnen de applicatie die u aan het ontwikkelen bent naar het configuratiebestand van de omgeving. In dit voorbeeld gebruiken we het ontwikkelomgevingsbestand dat zich bevindt in:

- 📂 `config/_development.json`

Controleer of de URL-configuratie al bestaat. Als deze niet bestaat, voegt u aan het einde van het configuratiebestand (in JSON-formaat) de URL-configuratieparameters toe, bijvoorbeeld:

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

Definieert het URL-prefix van het adres van de beheerinterface; de standaardwaarde is alleen `/`.

#### public

Definieert het URL-prefix van de openbare statische bestanden, zoals afbeeldingen, CSS-stijlen en JavaScript-code; de standaardwaarde is `/public`.

#### services

Definieert het begin-URL-adres van de REST API-webservices; de standaardwaarde is `/services`.

#### mcp

Definieert het begin-URL-adres van het web-endpoint van het MCP-protocol; de standaardwaarde is `/mcp`.

## Hosts

Navigeer binnen de applicatie die u aan het ontwikkelen bent naar het configuratiebestand van de omgeving. In dit voorbeeld gebruiken we het ontwikkelomgevingsbestand dat zich bevindt in:

- 📂 `config/_development.json`

Controleer of de Host-configuratie (domeinen) al bestaat. Als deze niet bestaat, voegt u aan het einde van het configuratiebestand (in JSON-formaat) de Host-configuratieparameters toe, bijvoorbeeld:

- Als er slechts één host is, gebruikt u een string als waarde:

```json
{
    ...
    "host": "mijn-project.com",
    ...
}
```

- Als er meerdere hosts zijn, gebruikt u een array van strings als waarde:

```json
{
    ...
    "host": [
        "mijn-project.com",
        "www.mijn-project.com"
    ],
    ...
}
```

Hiermee definieert u de globale hosts/domeinen van de applicatie; elk verzoek met een van deze hosts dat Netuno bereikt, wordt door de applicatie verwerkt.

U kunt ook specifieke hosts/domeinen definiëren voor elk type globale serviceserver dat Netuno biedt, bijvoorbeeld:

```json
{
    ...
    "host": {
        "admin": "admin.mijn-project.com",
        "services": ["api.mijn-project.com", "services.mijn-project.com"],
        "mcp": "mcp.mijn-project.com"
    },
    ...
}
```

Als het om slechts één host/domein gaat, gebruikt u een stringwaarde; als het om meerdere hosts/domeinen gaat, gebruikt u een array van strings. Beide worden ondersteund.

#### admin

Definieert het domein- of hostadres van de beheerinterface.

#### services

Definieert het domein- of hostadres van de REST API-webservices.

#### mcp

Definieert het domein- of hostadres van het endpoint van het MCP-protocol.

## Conclusie

Het aanpassen van URL's is belangrijk, zowel om ze intuïtiever te maken als om ze complexer te kunnen maken en de beveiliging te vergroten.

En het koppelen van de applicatie aan specifieke hosts of domeinen maakt beter beheer van toegangen en beschikbaarheid mogelijk.

Bijvoorbeeld: aan het beheeradres kan een prefix met een reeks willekeurige tekens worden toegevoegd, zodat alleen wie deze uit het hoofd kent toegang krijgt tot het toegangsadres; dit bemoeilijkt de toegang en voorkomt aanvallen.