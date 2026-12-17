---
sidebar_position: 12
id: permissions
title: Machtigingen
sidebar_label: Machtigingen
---

Hoe de toegang tot de backoffice wordt beheerd door rollen en organisaties.

## Inleiding

CLUAR beheert de toegang tot de backoffice via **rollen** (groepen), toegewezen aan personen binnen een **organisatie**. Elke REST-service van de server wordt ingedeeld in een toegangscategorie, en alleen wie de juiste rol heeft, binnen de juiste organisatie, kan deze gebruiken.

## Rollen

Er zijn 5 vooraf aangemaakte rollen (`user_group`):

| Code | Naam |
|---|---|
| `administrator` | Beheerder |
| `editor` | Redacteur |
| `author` | Auteur |
| `contributor` | Medewerker |
| `subscriber` | Abonnee |

:::info Niet alle rollen hebben al machtigingen toegewezen
Vandaag hebben alleen **Beheerder** en **Redacteur** daadwerkelijk ergens toegang toe — het zijn de enige rollen die in de toegangsregels worden genoemd (zie hieronder). Auteur, Medewerker en Abonnee bestaan al als optie in het formulier, maar hebben nog geen enkele toegang geconfigureerd; iemand een van deze rollen geven, geeft hem vandaag de dag geen toegang tot iets in de backoffice.
:::

## Organisatie

Een persoon heeft alleen een rol **binnen de context van een organisatie** — de koppeling wordt gemaakt in `Organisatie > Leden` (`organization_people`), door Persoon + Organisatie + Rol te associëren.

Vandaag bestaat er maar één organisatie, met de code `admins`, en alle machtigingen worden daarin gecontroleerd. De entiteit `organization` ondersteunt hiërarchie (`parent_id`, "ouder"-organisaties), maar die hiërarchie wordt in de huidige machtigingsregels nog niet gebruikt — alle controles wijzen direct naar de organisatie `admins`.

## Eerste toegang tot de bewerkingsmodus

CLUAR maakt onderscheid tussen twee verschillende plaatsen waar wordt ingelogd:

- De **backoffice van Netuno** (poort `9000` in ontwikkeling) — daar worden rechtstreeks de Netuno-gebruikers (`netuno_user`, het paar username/password) en alle entiteiten beheerd, inclusief Persoon en Rollen.
- Het **Besloten gebied** van de website zelf (`/login`, poort `3000` in ontwikkeling) — daar komt de inhoudsredacteur dagelijks binnen om toegang te krijgen tot de bewerkingsmodus van pagina's.

Om het Besloten gebied binnen te gaan en de bewerkingsmodus beschikbaar te hebben, is een Netuno-gebruiker met login nodig die aan een **Persoon** is gekoppeld, verbonden met de organisatie `admins` met de rol **Beheerder** of **Redacteur** (zie [Organisatie](#organisatie) hierboven).

### Standaardgebruiker

De `server/setup/030-people.js` van CLUAR maakt standaard al een Persoon "admin" aan die aan de Netuno-gebruiker met `id: 2` is gekoppeld, en de `server/setup/050-organization_people.js` koppelt die Persoon al aan de organisatie `admins` met de rol **Beheerder** — met andere woorden, deze gebruiker heeft vanaf het begin volledige toegang.

De login van deze standaardgebruiker is:

```
gebruiker: admin
wachtwoord: admin
```

Met deze inloggegevens kun je direct het Besloten gebied (`/login`) binnenkomen, al als Beheerder — zonder eerst een extra stap in de Netuno-backoffice te hoeven doen.

:::info Wijzig het standaardwachtwoord in productie
`admin`/`admin` is een bekende en voorspelbare combinatie van inloggegevens. Voordat een site naar productie gaat, wijzig je het wachtwoord van deze gebruiker (of maak je een nieuwe Beheerder aan en deactiveer je deze).
:::

### Nieuwe gebruikers aanmaken

Er zijn twee mogelijke wegen:

**Via het Besloten gebied (aanbevolen):** in `Gebruikers > Gebruiker maken` vraagt één enkel formulier om naam, gebruikersnaam, wachtwoord, e-mail, Organisatie en Rol — en maakt alles in één keer aan: de Netuno-gebruiker, de Persoon (al aan die gebruiker gekoppeld) en de koppeling aan de gekozen organisatie/rol. Je hoeft niet via de Netuno-backoffice te gaan.

**Alleen via de Netuno-backoffice:** omdat de backoffice rechtstreekse toegang geeft tot alle entiteiten, is het ook mogelijk dezelfde 3 stappen handmatig te doen, zonder daar weg te gaan:

1. Maak de Netuno-gebruiker (`netuno_user`) aan, met de gekozen gebruikersnaam/wachtwoord.
2. Maak een **Persoon** aan en associeer deze met die Netuno-gebruiker.
3. Koppel in `Organisatie > Leden` die Persoon aan de organisatie `admins`, met de rol Beheerder of Redacteur.

In beide gevallen kan de aangemaakte persoon al inloggen op `/login` en toegang krijgen tot de bewerkingsmodus.

## Hoe machtigingen worden toegepast

Elke service van de server wordt ingedeeld in een van deze categorieën, gedefinieerd in `server/core/cluar.permission.*`:

| Categorie | Wie heeft toegang | Voorbeelden |
|---|---|---|
| **Openbaar** | Iedereen, zonder login | Contact, avatar, login |
| **Inhoudsbeheer** | Beheerder + Redacteur | Pagina's, versies, componenten, woordenboek, acties |
| **Sitebeheer** | Alleen Beheerder | Instellingen, talen, synchronisatie |
| **Toegangsbeheer** | Alleen Beheerder | Organisaties, personen, gebruikers |

Elke service die niet in een van deze categorieën is opgenomen, wordt **standaard geweigerd** — dat is een bewuste keuze in de code (expliciet in het bestand becommentarieerd), zodat vergeten een nieuwe service te classificeren tot blokkering leidt, en niet tot vrije toegang uit onachtzaamheid.

:::info Machtigingen worden niet toegepast in de ontwikkelomgeving
In de omgeving `dev` geeft `cluar.permission.*` alle services meteen vrij aan het begin, vóór elke controle — met andere woorden, **de machtigingen worden alleen echt toegepast in productie/staging**. Bij lokaal testen heeft elke ingelogde gebruiker toegang tot alles, ongeacht de rol.
:::

## Interface: het menu filtert ook op machtiging

Naast de blokkering op de server filtert het zijmenu van het Besloten gebied (`website/src/components/SideMenu`) ook de zichtbare items op basis van de rol van de ingelogde persoon — om geen opties te tonen waarvoor deze geen machtiging zou hebben.

:::info Houd de twee lijsten gesynchroniseerd
De lijst van "wie wat mag zien" in de `SideMenu` wordt handmatig afgestemd op `cluar.permission.*`, `cluar.permission.*` en `cluar.permission.*` van de `cluar.permission.*` — het zijn twee afzonderlijke lijsten, één in de frontend en één in de backend. Bij het toevoegen van een nieuwe beveiligde service moeten beide worden bijgewerkt; alleen de server wijzigen verbergt de fout (het menu blijft een optie tonen die in de praktijk wordt geweigerd), en alleen het menu wijzigen beveiligt in feite niets.
:::

## Hoe een nieuwe service te beveiligen

1. Maak de service normaal aan in `server/services/`.
2. Voeg het pad van de service (`path/method`) toe aan de juiste lijst in `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` of `cluar.permission.*` — afhankelijk van wie hem moet kunnen gebruiken. Als hij openbaar is, voeg je hem toe aan `cluar.permission.*`.
3. Als de service een overeenkomend item heeft in het menu van het Besloten gebied, werk dan ook de `SideMenu` bij zodat het filter overeenkomt met de werkelijke machtiging.