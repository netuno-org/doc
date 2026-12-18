---
sidebar_position: 2
id: apps
title: Apps
---

Netuno is een server voor meerdere applicaties die de toegang tot applicaties distribueert via domeinen en subdomeinen.

Meerdere webapplicaties kunnen zowel openbaar als privé zijn, omdat Netuno de constructie van backoffices verzorgt. Daarom hebben applicaties doorgaans altijd privétoegang, maar de openbare interface is optioneel.

Bij het ontwikkelen van meerdere applicaties in Netuno kunnen deze zowel ontkoppeld als gekoppeld zijn op databaseniveau.

Dit betekent dat we dezelfde database kunnen delen tussen meerdere applicaties of aparte databases per applicatie kunnen hebben.

## Map van de applicaties

De applicaties staan in de map `apps` in de hoofdmap van Netuno.

Dit is waar alle applicaties die Netuno kan gebruiken zich bevinden.

Wanneer we een nieuwe applicatie maken met het commando:

- `./netuno app`

Er wordt een map met de naam van de applicatie aangemaakt in de map `apps` om de volledige applicatiestructuur te bevatten.

Wanneer een bestaande applicatie moet worden gebruikt, zoals een applicatie die beschikbaar is op Git, moet deze in de map `apps` worden gekloond.

## Externe applicaties

Netuno maakt het mogelijk om applicaties buiten de map `apps` te hebben.

Om een externe applicatie te configureren, moet je het bestand `applicatie-naam.json` in de map `apps` aanmaken.

Dit JSON-bestand moet een object bevatten met de sleutel `home` en het pad naar de map waar de externe applicatie zich bevindt.

> Het kan een absoluut of relatief pad zijn; doorgaans werkt elke manier om het pad te definiëren, zolang het pad correct is.

Voorbeeld met het volledige pad:

```json title="apps/mijn_app.json"
{
  "home": "/home/gebruiker/projecten/mijn_app"
}
```

Voorbeeld met het relatieve pad vanaf de map `apps`:

```json title="apps/cluar.json"
{
  "home": "../../../Ontwikkeling/cluar"
}
```

Voorbeeld met een speciale snelkoppeling in het pad, relatief aan de hoofdmap van de gebruiker:

```json title="apps/mijn_app.json"
{
  "home": "~/Projecten/MijnApp"
}
```

In het JSON-bestand is het mogelijk om elke applicatieconfiguratie te overschrijven; voeg de applicatieconfiguratie die je wilt wijzigen toe aan het JSON-object.

## Adres van de applicatie

Netuno distribueert de toegang tot applicaties automatisch via het domein en subdomein.

Wanneer een verzoek bij Netuno binnenkomt, wordt het domein als volgt verwerkt:

- `http://`**mijn-app-subdomein**`.mijn-domein.org/`

Netuno zoekt tot de eerste punt of er een applicatie met deze naam bestaat.

> Hierbij wordt het teken `-` (streepje) in het subdomein automatisch vervangen door `_` (underscore) voor de naam van de applicatie.
>
> Omdat `-` (streepje) geen geldig teken is in de naam van de applicatie en `_` (underscore) geen geldig teken is in het domein.
>
> Deze aanpassing wordt daarom automatisch intern in Netuno uitgevoerd.

Als er een applicatie met deze naam bestaat, dan is dat de applicatie die het verzoek ontvangt.

Als er geen applicatie met deze naam bestaat, wordt het verzoek aan de standaardapplicatie (_default_) geleverd.

Deze domeinresolutie werkt ook bij een sub-subdomein, bijvoorbeeld:

- `http://`**mijn-app-sub-subdomein**`.subdomein.mijn-domein.org/`

Dat wil zeggen: tot de eerste punt wordt bepaald welke applicatie het verzoek ontvangt om te worden verwerkt.

Netuno maakt het ook mogelijk om een exact adres met domein voor de applicatie te definiëren; je hoeft alleen het exacte adres te definiëren waarop de applicatie zal werken.

Met de configuratie van `host` en `url` in de applicaties is het mogelijk om de adressen aan te passen. Zie hier meer over:

- [URL's aanpassen](/docs/academy/server/custom-urls)

> Het gebruik van de automatische manier om domeinen te verwerken zorgt ervoor dat applicaties in de meeste gevallen werken. Als er toch situaties zijn die een volledig ander en specifiek adres vereisen om de applicatie te laten werken, dan is het nodig om dit in de configuratie te definiëren.

## Ontkoppelde applicaties met meerdere databases

Wanneer het gaat om applicaties met volledig verschillende werkingsgebieden, heeft het geen zin om dezelfde database te delen.

Stel dat je een applicatie hebt voor het verzenden van nieuwsbrieven, een andere voor het beheren van boeken en weer een andere voor het beheren van leveringen. Geen enkele heeft informatie nodig die in een andere applicatie is opgeslagen; ze zijn volledig onafhankelijk.

Daarom is er geen reden om dezelfde database te delen; elke applicatie moet juist een eigen database hebben:

![Ontkoppelde applicaties.](/docs/assets/business/apps-db-pt-desacopladas.svg "Ontkoppelde applicaties.")

Op deze manier kent geen enkele applicatie de informatie die in de andere applicaties is opgeslagen, en is de volledige werking ervan onafhankelijk van de andere bestaande applicaties.

## Gekoppelde applicaties in dezelfde database

Wanneer we werken met applicaties die informatie moeten delen en er een groot datavolume kan zijn, is het delen van de database de meest haalbare oplossing qua prestaties, maar niet de beste oplossing qua beveiliging en integriteit van gegevens.

Daarom worden er om redenen van beveiliging en integriteit doorgaans grote webapplicaties gemaakt waarin alles gecentraliseerd is in één complexe applicatie die een eigen, exclusieve database gebruikt. Als de applicatie externe gegevens nodig heeft, kan deze indien nodig integreren met andere databases en webservices.

In dit geval biedt Netuno al alle middelen voor het ontwikkelen van dit soort applicaties, maar het biedt ook een goede oplossing voor applicaties met een gedeelde database.

Omdat het belangrijkste probleem de beveiliging en integriteit van gegevens is, worden applicaties in Netuno automatisch beperkt tot hun eigen tabellen die aan hun formulieren zijn gerelateerd wanneer meerdere applicaties dezelfde database gebruiken.

Het maakt het mogelijk om het formulier en dus ook de bijbehorende tabel te delen met de andere applicaties die aan de database zijn gekoppeld.

Stel je een scenario voor waarin je een applicatie hebt voor klantenbeheer, een andere voor leveranciersbeheer en weer een andere voor facturatie. Dit komt doordat je zowel facturen van leveranciers moet betalen als facturen van klanten moet ontvangen.

De klantenapplicatie mag geen gegevens delen met de leveranciersapplicatie; het zijn verschillende applicaties.

Maar de facturatieapplicatie moet met beide applicaties integreren om de gegevens van de klanten- en leveranciersapplicatie te verkrijgen, zodat facturen kunnen worden gekoppeld en incasso's en betalingen in de verschillende situaties kunnen worden beheerd.

![Gekoppelde applicaties.](/docs/assets/business/apps-db-pt-acopladas.svg "Gekoppelde applicaties.")

Om te garanderen dat applicaties niet interfereren met elkaars gevoelige gegevens, wordt ook aanbevolen om voor elke applicatie afzonderlijke databasetoegangen te gebruiken. Daarnaast kun je via de database hun toegang tot tabellen beheren om te garanderen dat er geen ongewenste interferentie is.

Verder zorgt Netuno voor de controle om te scheiden wat bij de ene of de andere applicatie hoort en ook wat tussen hen wordt gedeeld.