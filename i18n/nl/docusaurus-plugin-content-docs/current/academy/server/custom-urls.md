---
id: custom-urls
title: Aangepaste URL's en hosts
sidebar_label: Aangepaste URL's en hosts
---

## Inleiding

Netuno maakt het mogelijk om de standaardadressen te wijzigen, bijvoorbeeld:

- Het adres van de beheerinterface, `admin`.
- Het adres van openbare bestanden, zoals afbeeldingen, CSS en JS, `public`.
- Het adres van de services van de REST-API, `services`.
- Het adres van het endpoint van het MCP-protocol, `mcp`.

## URL's

Navigeer in de applicatie die u aan het ontwikkelen bent naar het omgevingsconfiguratiebestand. In dit voorbeeld gebruiken we het bestand voor de lokale ontwikkelomgeving op:

- 📂 `config/_development.json`

Controleer of de URL-configuratie al bestaat; als deze niet bestaat, voeg dan aan het einde van het configuratiebestand (in JSON-formaat) de URL-configuratieparameters toe, bijvoorbeeld:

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

Definieert het prefix van het URL-adres van de beheerinterface; de standaardwaarde is alleen `/`.

#### public

Definieert het prefix van het URL-adres van de openbare statische bestanden, zoals afbeeldingen, CSS-stijlen en JavaScript-code; de standaardwaarde is `/public`.

#### services

Definieert het begin-URL-adres van de webservices van de REST-API; de standaardwaarde is `/services`.

#### mcp

Definieert het begin-URL-adres van het web-endpoint van het MCP-protocol; de standaardwaarde is `/mcp`.

## Hosts

Navigeer in de applicatie die u aan het ontwikkelen bent naar het omgevingsconfiguratiebestand. In dit voorbeeld gebruiken we het bestand voor de lokale ontwikkelomgeving op:

- 📂 `config/_development.json`

Controleer of de Host-configuratie (domeinen) al bestaat; als deze niet bestaat, voeg dan aan het einde van het configuratiebestand (in JSON-formaat) de Host-configuratieparameters toe, bijvoorbeeld:

- Gebruik een string als waarde als er maar één host is:

```json
{
    ...
    "host": "mijn-project.com",
    ...
}
```

- Gebruik een array van strings als waarde als er meerdere hosts zijn:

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

Op deze manier definieert u de globale hosts/domeinen van de applicatie; elk verzoek met een van deze hosts dat bij Netuno binnenkomt, wordt door de applicatie verwerkt.

U kunt ook specifieke hosts/domeinen definiëren voor elk type server voor globale services dat Netuno biedt, bijvoorbeeld:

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

Als er maar één host/domein is, gebruikt u een waarde van het type string; als er meerdere hosts/domeinen zijn, gebruikt u een array met strings. Beide worden ondersteund.

#### admin

Definieert het domein- of hostadres voor de beheerinterface.

#### services

Definieert het domein- of hostadres voor de webservices van de REST-API.

#### mcp

Definieert het domein- of hostadres voor het endpoint van het MCP-protocol.

## Conclusie

Het aanpassen van URL's is belangrijk, zowel om ze intuïtiever te maken als om ze complexer te kunnen maken en de beveiliging te verhogen.

En de koppeling van de applicatie aan specifieke hosts of domeinen maakt het mogelijk om het toegangsbeheer en de beschikbaarheid te verbeteren

Bijvoorbeeld: op het beheeradres kan een prefix met een reeks willekeurige tekens worden geplaatst, zodat alleen iemand die het uit het hoofd kent toegang krijgt tot het toegangsadres; dit bemoeilijkt de toegang en voorkomt aanvallen.