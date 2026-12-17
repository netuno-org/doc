---
sidebar_position: 12
id: permissions
title: Rechten
sidebar_label: Rechten
---

Hoe de toegang tot de backoffice wordt beheerd via rollen en organisaties.

## Inleiding

CLUAR beheert de toegang tot de backoffice via **rollen** (groepen), toegewezen aan personen binnen een **organisatie**. Elke REST-service van de server is ingedeeld in een toegangscategorie, en alleen wie de juiste rol heeft, binnen de juiste organisatie, kan deze gebruiken.

## Rollen

Er zijn 5 vooraf aangemaakte rollen (`user_group`):

| Code | Naam |
|---|---|
| `administrator` | Beheerder |
| `editor` | Redacteur |
| `author` | Auteur |
| `contributor` | Bijdrager |
| `subscriber` | Abonnee |

:::info Niet alle rollen hebben nog rechten toegewezen
Vandaag hebben alleen **Beheerder** en **Redacteur** daadwerkelijk ergens toegang toe — het zijn de enige rollen die in de toegangsregels worden genoemd (zie hieronder). Auteur, Bijdrager en Abonnee bestaan al als optie in het formulier, maar hebben nog geen enkele toegang geconfigureerd; iemand een van deze rollen geven geeft hem vandaag geen toegang tot iets in de backoffice.
:::

## Organisatie

Een persoon heeft alleen een rol **binnen de context van een organisatie** — de koppeling wordt gemaakt in `Organisatie > Leden` (`organization_people`), waarbij Persoon + Organisatie + Rol worden gekoppeld.

Vandaag bestaat er maar één organisatie, met de code `admins`, en het is daarin dat alle rechten worden gecontroleerd. De entiteit `organization` ondersteunt hiërarchie (`parent_id`, "ouder"-organisaties), maar deze hiërarchie wordt nog niet gebruikt in de huidige rechtenregels — alle controles wijzen rechtstreeks naar de organisatie `admins`.

## Eerste toegang tot de bewerkingsmodus

CLUAR onderscheidt twee verschillende plaatsen waar je kunt inloggen:

- De **backoffice van Netuno** (poort `9000` in ontwikkeling) — hier worden rechtstreeks de Netuno-gebruikers (`netuno_user`, het paar gebruikersnaam/wachtwoord) en alle entiteiten beheerd, inclusief Persoon en Rollen.
- Het **Besloten gedeelte** van de website zelf (`/login`, poort `3000` in ontwikkeling) — hier logt de inhoudsredacteur dagelijks in om toegang te krijgen tot de bewerkingsmodus van de pagina's.

Om het Besloten gedeelte binnen te gaan en de bewerkingsmodus beschikbaar te hebben, is een Netuno-gebruiker met login nodig die gekoppeld is aan een **Persoon**, die op zijn beurt is gekoppeld aan de organisatie `admins` met de rol **Beheerder** of **Redacteur** (zie [Organisatie](#organisatie) hierboven).

### Standaardgebruiker

De `server/setup/030-people.js` van CLUAR maakt standaard al een Persoon "admin" aan die gekoppeld is aan de Netuno-gebruiker met `id: 2`, en de `server/setup/050-organization_people.js` koppelt die Persoon al aan de organisatie `admins` met de rol **Beheerder** — met andere woorden, deze gebruiker heeft dus vanaf het begin volledige toegang.

De inloggegevens van deze standaardgebruiker zijn:

```
gebruikersnaam: admin
wachtwoord: admin
```

Met deze inloggegevens kun je rechtstreeks als Beheerder in het Besloten gedeelte (`/login`) inloggen — zonder eerst een extra stap in de backoffice van Netuno te hoeven doen.

:::info Wijzig het standaardwachtwoord in productie
`admin`/`admin` is een bekende en voorspelbare combinatie van inloggegevens. Voordat een site naar productie gaat, wijzig je het wachtwoord van deze gebruiker (of maak je een nieuwe Beheerder aan en deactiveer je deze).
:::

### Nieuwe gebruikers aanmaken

Er zijn twee mogelijke wegen:

**Via het Besloten gedeelte (aanbevolen):** in `Gebruikers > Gebruiker aanmaken` vraagt één enkel formulier om naam, gebruikersnaam, wachtwoord, e-mail, Organisatie en Rol — en maakt alles in één keer aan: de Netuno-gebruiker, de Persoon (al gekoppeld aan die gebruiker) en de koppeling aan de gekozen organisatie/rol. Je hoeft niet via de backoffice van Netuno te gaan.

**Alleen via de backoffice van Netuno:** omdat de backoffice rechtstreekse toegang geeft tot alle entiteiten, kun je dezelfde 3 stappen ook handmatig uitvoeren zonder daar weg te gaan:

1. Maak de Netuno-gebruiker (`netuno_user`) aan, met de gekozen gebruikersnaam/wachtwoord.
2. Maak een **Persoon** aan en koppel deze aan die Netuno-gebruiker.
3. Koppel in `Organisatie > Leden` die Persoon aan de organisatie `admins`, met de rol Beheerder of Redacteur.

In beide gevallen kan de aangemaakte persoon al inloggen op `/login` en toegang krijgen tot de bewerkingsmodus.

## Hoe rechten worden toegepast

Elke service van de server is ingedeeld in een van deze categorieën, gedefinieerd in `server/core/cluar.permission.*`:

| Categorie | Wie heeft toegang | Voorbeelden |
|---|---|---|
| **Openbaar** | Iedereen, zonder login | Contact, avatar, login |
| **Inhoudsbeheer** | Beheerder + Redacteur | Pagina's, versies, componenten, woordenboek, acties |
| **Sitebeheer** | Alleen Beheerder | Instellingen, talen, synchronisatie |
| **Toegangsbeheer** | Alleen Beheerder | Organisaties, personen, gebruikers |

Elke service die niet in een van deze categorieën is vermeld, wordt **standaard geweigerd** — dit is een bewuste keuze in de code (expliciet in het bestand becommentarieerd), zodat het vergeten te classificeren van een nieuwe service leidt tot blokkering en niet tot vrije toegang uit onachtzaamheid.

:::info De rechten worden niet toegepast in de ontwikkelomgeving
In de omgeving `dev` geeft `cluar.permission.*` alle services meteen vrij, vóór elke controle — met andere woorden, **de rechten worden alleen echt toegepast in productie/staging**. Bij lokaal testen heeft elke ingelogde gebruiker toegang tot alles, ongeacht de rol.
:::

## Interface: het menu filtert ook op rechten

Naast de blokkering op de server filtert het zijmenu van het Besloten gedeelte (`website/src/components/SideMenu`) ook de zichtbare items op basis van de rol van de ingelogde persoon — om geen opties te tonen die deze persoon niet zou mogen gebruiken.

:::info Houd de twee lijsten gesynchroniseerd
De lijst van "wie wat mag zien" in `SideMenu` wordt handmatig afgestemd op `cluar.permission.*`, `cluar.permission.*` en `cluar.permission.*` van `cluar.permission.*` — het zijn twee afzonderlijke lijsten, één in de frontend en één in de backend. Wanneer je een nieuwe beveiligde service toevoegt, moet je beide bijwerken; alleen de server wijzigen verbergt de fout (het menu blijft een optie tonen die in de praktijk wordt geweigerd), en alleen het menu wijzigen beveiligt niets.
:::

## Een nieuwe service beveiligen

1. Maak de service normaal aan in `server/services/`.
2. Voeg het servicepad (`path/method`) toe aan de juiste lijst in `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` of `cluar.permission.*` — afhankelijk van wie het moet kunnen gebruiken. Als het openbaar is, voeg je het toe aan `cluar.permission.*`.
3. Als de service een overeenkomstig item heeft in het menu van het Besloten gedeelte, werk dan ook de `SideMenu` bij zodat het filter overeenkomt met de werkelijke rechten.