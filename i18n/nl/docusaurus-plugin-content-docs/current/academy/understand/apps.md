---
sidebar_position: 2
id: apps
title: Applicaties
---

Netuno is een server voor meerdere applicaties en verdeelt de toegang tot applicaties via domeinen en subdomeinen.

Meerdere webapplicaties die zowel openbaar als privé kunnen zijn, zoals Netuno backoffices bouwt. Daarom hebben applicaties standaard altijd een privétoegang, maar de publieke interface is optioneel.

Bij het ontwikkelen van meerdere applicaties in Netuno kunnen deze zowel ontkoppeld als gekoppeld zijn op databaseniveau.

Dit betekent dat we dezelfde database kunnen delen door meerdere applicaties of aparte databases kunnen hebben voor elke applicatie.

## Map van de applicaties

De applicaties staan in de map `apps` in de hoofdmap van Netuno.

Dit is waar alle applicaties die Netuno kan gebruiken zich bevinden.

Wanneer we een nieuwe applicatie maken met het commando:

- `./netuno app`

Er wordt een map met de naam van de applicatie aangemaakt in de map `apps` om de volledige structuur van de applicatie te bevatten.

Wanneer het nodig is om een bestaande applicatie te gebruiken, zoals een applicatie die beschikbaar is in GIT, moet deze in de map `apps` worden gekloond.

## Externe applicaties

Netuno maakt het mogelijk om applicaties buiten de map `apps` te hebben.

Om een externe applicatie te configureren, moet je het bestand `applicatie-naam.json` in de map `apps` aanmaken.

Dit JSON-bestand moet een object bevatten met de sleutel `home` en het pad naar de map waar de externe applicatie zich bevindt.

> Het kan zowel een absoluut als een relatief pad zijn; normaal gesproken werkt elke manier om het pad te definiëren, zolang het pad correct is.

Voorbeeld met het volledige pad:

```json title="apps/mijn_app.json"
{
  "home": "/home/gebruiker/projecten/mijn_app"
}
```

Voorbeeld met het relatieve pad vanaf de map `apps`:

```json title="apps/kluis.json"
{
  "home": "../../../Ontwikkeling/kluis"
}
```

Voorbeeld met een speciale snelkoppeling in het pad, relatief aan de hoofdmap van de gebruiker:

```json title="apps/mijn_app.json"
{
  "home": "~/Projecten/MijnApp"
}
```

In het JSON-bestand is het mogelijk om elke configuratie van de applicatie te overschrijven; voeg in het JSON-object de configuratie van de applicatie toe die je wilt wijzigen.

## Adres van de applicatie

Netuno verdeelt automatisch de toegang tot applicaties via het domein en subdomein.

Wanneer een verzoek bij Netuno binnenkomt, wordt het domein als volgt verwerkt:

- `http://`**mijn-app-subdomein**`.mijn-domein.org/`

Netuno zoekt tot aan de eerste punt of er een applicatie met deze naam bestaat.

> Hierbij wordt het teken `-` (streepje) in het subdomein automatisch vervangen door `_` (onderstrepingsteken) voor de naam van de applicatie.
> 
> Omdat `-` (streepje) geen geldig teken is in de naam van de applicatie en `_` (onderstrepingsteken) geen geldig teken is in het domein.
> 
> Deze aanpassing wordt dus automatisch intern in Netuno uitgevoerd.

Als er een applicatie met deze naam bestaat, dan is dat de applicatie die het verzoek ontvangt.

Als er geen applicatie met deze naam bestaat, wordt het verzoek aan de standaardapplicatie (_default_) geleverd.

Deze domeinresolutie werkt ook bij een sub-subdomein, bijvoorbeeld:

- `http://`**mijn-app-sub-subdomein**`.subdomein.mijn-domein.org/`

Dat wil zeggen, tot aan de eerste punt wordt bepaald welke applicatie het verzoek zal ontvangen om te verwerken.

En Netuno maakt het ook mogelijk om een exact adres met domein voor de applicatie te definiëren; je hoeft alleen het exacte adres te definiëren waarop de applicatie zal werken.

Met de configuratie van `host` en `url` in de applicaties is het mogelijk om de adressen aan te passen; zie meer hierover in:

- [URL's aanpassen](/docs/academy/server/custom-urls)

> Door de automatische manier om domeinen te verwerken, werken de applicaties in de overgrote meerderheid van de gevallen. Als er toch situaties zijn waarin een volledig ander en specifiek adres nodig is voor de werking van de applicatie, dan moet je dit in de configuratie definiëren.

## Ontkoppelde applicaties in meerdere databases

Wanneer het gaat om applicaties met volledig verschillende werkingssferen, heeft het geen zin om dezelfde database te delen.

Stel dat je een applicatie hebt voor het verzenden van Nieuwsbrieven, een andere voor het beheren van Boeken en een andere voor het beheren van Leveringen, waarbij geen enkele informatie nodig heeft die in een andere applicatie is opgeslagen; deze zijn volledig onafhankelijk.

Daarom is er geen reden om dezelfde database te delen; elke applicatie heeft haar eigen database:

![Ontkoppelde applicaties.](/docs/assets/business/apps-db-pt-desacopladas.svg "Ontkoppelde applicaties.")

Op deze manier kent geen enkele applicatie de informatie die in de andere applicaties is opgeslagen, en is de volledige werking onafhankelijk van de andere bestaande applicaties.

## Gekoppelde applicaties in dezelfde database

Wanneer we werken met applicaties die informatie moeten delen en er een groot datavolume kan zijn, is het delen van de database de meest haalbare oplossing qua prestaties, maar niet de beste oplossing qua beveiliging en integriteit van de gegevens.

Daarom worden er vanwege beveiliging en integriteit meestal grote webapplicaties gemaakt waarin alles gecentraliseerd is in één complexe applicatie die haar eigen exclusieve database gebruikt. Als de applicatie externe gegevens nodig heeft, kan deze indien nodig integreren met andere databases en webservices.

In dit geval biedt Netuno al alle middelen voor de ontwikkeling van dit soort applicaties, maar het biedt ook een goede oplossing voor applicaties met een gedeelde database.

Omdat het belangrijkste probleem de beveiliging en integriteit van de gegevens is, worden applicaties in Netuno automatisch beperkt tot hun tabellen die gerelateerd zijn aan hun formulieren wanneer meerdere applicaties dezelfde database gebruiken.

Het maakt het mogelijk om het formulier en daardoor de bijbehorende tabel te delen met de andere applicaties die aan de database zijn gekoppeld.

Stel je een scenario voor waarin je een applicatie hebt voor klantenbeheer, een andere voor leveranciersbeheer en een andere voor facturatie; dat komt doordat je zowel facturen van leveranciers moet betalen als facturen van klanten moet ontvangen.

De klantenapplicatie mag geen gegevens delen met de leveranciersapplicatie; het zijn verschillende applicaties.

Maar de facturatieapplicatie moet met beide applicaties integreren om de gegevens van de klantenapplicatie en de leveranciersapplicatie te verkrijgen, zodat zij facturen kan relateren en incasso's en betalingen in de verschillende situaties kan beheren.

![Gekoppelde applicaties.](/docs/assets/business/apps-db-pt-acopladas.svg "Gekoppelde applicaties.")

Om te garanderen dat de applicaties niet interfereren met elkaars gevoelige gegevens, wordt ook aanbevolen om voor elke applicatie afzonderlijke databasetoegangen te gebruiken. Bovendien kun je via de database de toegang tot tabellen beheren om ongewenste interferentie te voorkomen.

Voor de rest voert Netuno de controle uit om te scheiden wat bij de ene of de andere applicatie hoort en wat tussen hen wordt gedeeld.