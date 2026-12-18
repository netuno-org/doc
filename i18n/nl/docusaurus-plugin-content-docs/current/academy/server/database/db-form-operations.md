---
id: db-form-operations
title: Form en databasebewerkingen
sidebar_label: DB Form
---

## Voordat je begint

Voordat je verdergaat, zorg ervoor dat je kennis hebt van SQL en tabelrelaties zoals "een-op-veel" en "veel-op-een".

Daarnaast is voorkennis over de `Forms` van Netuno en hoe ze zijn georganiseerd nodig om het maximale uit DB Form te halen.

## Inleiding

Bij softwareontwikkeling moeten we vaak informatie uit een database ophalen, en dat met ruwe SQL doen maakt het geheel nogal omslachtig en stressvol. Query verandert het opbouwen van SQL-queries in een intuïtieve en stressvrije ervaring. Hiermee kun je krachtige queries maken met gebruiksvriendelijke methodes die de complexiteit van ruwe SQL abstraheren en een manier van queryontwikkeling bieden die aansluit bij je denkproces.

## Hoe het werkt

De kern van DB Form is de mogelijkheid om SQL-opdrachten te structureren met objecten en methodes. In plaats van SQL-opdrachten rechtstreeks te schrijven, laat DB Form je een objectgeoriënteerd mechanisme gebruiken om queries en bewerkingen programmatisch te definiëren.

Elke query of databasebewerking wordt voorgesteld als een object.

Je maakt instanties van queryklassen die verschillende onderdelen van SQL inkapselen, zoals selectie, filtering, groepering, enz. En je voert ook bewerkingen uit om records te verwijderen, in te voegen en bij te werken.

## Initialisatie

Alles begint met de initialisatie van DB Form, die moet weten wat de naam is van het basis- of hoofdformulier dat wordt gebruikt. Met andere woorden: formulieren in Netuno vertegenwoordigen altijd databasetabellen, dus dit is hetzelfde als zeggen welke de basistabel of de hoofdtabel is.

In dit voorbeeld initialiseren we DB Form vanuit het formulier/de tabel `personen`:

```javascript
const dbFormPersonen = _db.form("personen")
```

Zodra DB Form is geïnitialiseerd, kunnen we queries of bewerkingen uitvoeren.

## Eenvoudige query

DB Form biedt twee veelgebruikte methodes om gegevens op te halen, naast paginering en distincte resultaten, namelijk:

- `all` - Alle records als een lijst.
- `first` - Haalt alleen het eerste record op.

Bekijk de volgende voorbeelden.

Om alle personen op te halen:

```javascript
const dbPersonen = _db.form("personen")
    .all()
```

Om slechts één persoon op te halen:

```javascript
const dbPersoon = _db.form("personen")
    .first()
```

## Filters en voorwaarden

Met `where` kunnen we gegevens filteren die aan bepaalde voorwaarden voldoen.

Bekijk een paar voorbeelden:

```js
const dbPersoon = _db.form("personen")
    .where(_db.where("persoon_gebruiker_id").equals(_user.id))
    .first()
```

```js
const dbPersonen = _db.form("personen")
    .where(
        _db.where("type").in(_val.list().add("klant").add("beheerder"))
            .and("email").notEqual(null)
    ).all()
```

## Where-vergelijkingen

`_db.where` levert het object [DBFormWhere](/docs/library/objects/DBFormWhere) dat de volgende vergelijkingsbewerkingen ondersteunt:

Vergelijkingen met numerieke en tekstuele operatoren:

-  `equal(...)` of `equals(...)` - Controleert gelijkheid; dit is `=`.
-  `notEqual(...)` of `notEquals(...)` - Of het verschilt van de doorgegeven waarde; dit is `<>`.
-  `greaterThan(...)` - Of het groter is dan de doorgegeven waarde; dit is `>`.
-  `lessThan(...)` - Of het kleiner is dan de doorgegeven waarde; dit is `<`.
-  `greaterOrEqualsThan(...)` - Of het groter is dan of gelijk is aan de doorgegeven waarde; dit is `>=`.
-  `lessOrEqualsThan(...)` - Of het kleiner is dan of gelijk is aan de doorgegeven waarde; dit is `<=`.

Tekstvoorwaarden met de operator `LIKE`:

-  `startsWith('text')` - Of het begint met het opgegeven voorvoegsel; dit is `LIKE '...%'`.
-  `endsWith('text')` - Of het eindigt met het opgegeven achtervoegsel; dit is `LIKE '%...'`.
-  `contains('text')` - Of het de term bevat; dit is `LIKE '%...%'`.

Voorwaarden met lijsten en de operator `IN`:

-  `in(_val.list()...)` - Of het gelijk is aan een waarde in de lijst; dit is de voorwaarde `IN (...)`.
-  `notIn(_val.list()...)` - Of het niet gelijk is aan een waarde in de lijst; dit is de voorwaarde `NOT IN (...)`.

## Praktische queryvoorbeelden

`DB Form` is toegankelijk via de bron `_db.form('form')`; zodra je die aanroept, heb je de basisquery in handen die je kunt configureren met de beschikbare methodes en objecten.

### Veel-op-een en distincte resultaten

```javascript
const query = _db.form('personen')
    .where(
        _db.where('naam').startsWith('jan')
        .and(
             _db.where('email').contains('ja')
             .or('email').endsWith('com')
         )
    )
    .link('functie', _db.where('code').equal('manager'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'persoon_gebruiker_id',  
            _db.where('mail').startsWith('jan')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('personen')
            )
        )
    )
    .get("personen.naam", "personen_naam")
    .get("personen.actief", "personen_actief")
    .get("personen.uid", "personen_uid")
    .debug(true)
    .distinct(true)

const resultaten = query.all();
```

In het bovenstaande voorbeeld voeren we een query uit op de tabel `personen` en relateren we deze aan nog twee andere tabellen, `functie` en `netuno_user`, waarbij `functie` via de methode `link` wordt gerelateerd en `netuno_user` via `join`. Je kunt zien dat `link` veel eenvoudiger is dan `join`; dat komt doordat `link` de relatie uit Netuno's `Form` hergebruikt om de relatie te mappen, terwijl `join` alleen de informatie gebruikt die in de methode is opgegeven. Je kunt ook de overige gebruikte methodes en objecten zien, zoals:

- `where` : Object dat wordt gebruikt om voorwaarden voor een tabel op te bouwen.
- `link` : Methode die de hoofdtabel relateert aan een andere tabel met de criteria van Netuno's `Form`.
- `join` : Methode die een object voor een tabelrelatie ontvangt.
- `get` : Methode die bepaalt welke velden in de query worden geretourneerd.
- `manyToOne` : Object dat het type relatie tussen tabellen definieert; in dit geval een `Many To One`-relatie.
- `debug` : Methode die bepaalt of de opgebouwde query in de console wordt afgedrukt.
- `distinct` : Methode die bepaalt of de opdracht `DISTINCT` op de query wordt toegepast.
- `all` : Methode die de query uitvoert en de resultaten als lijst retourneert.

> De methode `link` mag alleen worden gebruikt wanneer de tabellen al een relatie hebben via Netuno's `Form`.

### Eerste record met relatie en sortering

```javascript
const query = _db.form('personen')
    .where(
        _db.where('naam').startsWith('jan')
        .and('email').in(
            _val.list().add('eerste@mail.com').add('tweede@mail.com'))
    )
    .link('functie')
    .get("personen.naam", "personen_naam")
    .get("personen.actief", "personen_actief")
    .get("functie.code", "functie_code")
    .order('personen.leeftijd', 'desc')
    .debug(true)

const eersteResultaat = query.first();
```
Aan het einde van het bovenstaande voorbeeld roepen we de methode `first()` aan; deze retourneert de eerste treffer die bij de uitvoering van de query wordt gevonden. Als er geen wordt gevonden, retourneert deze `null`.

### Paginering

```javascript
const query = _db.form('personen')
    .link(
        'functie', 
        _db.link('taak')
    )
    .get("personen.naam", "personen_naam")
    .get("personen.actief", "personen_actief")
    .get("functie.code", "functie_code")
    .group("personen.id")
    .debug(true)

const pagina = query.page(_db.pagination(1, 10));
```

> Het paginanummer in het Pagination-object begint bij 1, dus het bovenstaande voorbeeld is equivalent aan: `offset = 0` en `limit = 10`.  

Aan het einde van het bovenstaande voorbeeld roepen we de methode `page()` aan en geven we als parameter het object `pagination` mee dat de pagineringsvoorkeuren bevat. Deze retourneert een pagina-object met de equivalente attributen, bijvoorbeeld:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"functie_code": "trainee",
			"personen_actief": true,
			"personen_naam": "Piet Jansen"
		},
		{
			"functie_code": "manager",
			"personen_actief": true,
			"personen_naam": "Jan de Vries"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## Records invoegen

Om gegevens in de database in te voegen, gebruiken we de methode `insert`, bijvoorbeeld:

```javascript
const dbPersoonIngevoegd = _db.form("personen")
    .set("naam", "Jan de Vries")
    .set("email", "jan@mail.com")
    .insert();
```

Met het resultaat van `insert` kunnen we de id van het record dat in de database is ingevoegd ophalen.

Daarom haal je uit `dbPersoonIngevoegd` de `id` van het ingevoegde record als volgt:

```javascript
_log.info("Ingevoegde persoon-ID: "+ dbPersoonIngevoegd.getInt('id'))
```

## Records bewerken

Via het DB Form-object kun je de records van de query gemakkelijk en intuïtief bijwerken.

```javascript
_db.form('personen')
    .link(
        'functie',
        _db.where('code').equal('trainee')
    )
    .set("naam", "nieuwe naam")
    .set("email", "mijnnieuweemail@mail.com")
    .update();
```

> `Belangrijk`. De methode `update()` werkt alle treffers van de query bij, dus wees voorzichtig bij het gebruik ervan.

> Daarnaast kun je andere methodes combineren, zoals `order()` en `limit()`, om je queries te verbeteren.

## Records verwijderen

DB Form stelt je ook in staat om records die door de query worden geretourneerd eenvoudig te verwijderen.

```javascript
_db.form('personen')
    .link(
        'functie',
        _db.where('code').equal('trainee')
    )
    .delete();
```

> `Belangrijk`. De methode `delete()` verwijdert alle treffers van de query, dus wees voorzichtig bij het gebruik ervan.

> Net als bij de andere kun je andere methodes combineren, zoals `order()` en `limit()`, om de resultaten te verbeteren.