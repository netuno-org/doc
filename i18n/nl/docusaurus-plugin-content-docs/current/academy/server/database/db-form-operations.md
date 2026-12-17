---
id: db-form-operations
title: Form en de basisbewerkingen van de database
sidebar_label: DB Form
---

## Voordat u begint

Zorg er voordat u verdergaat voor dat u basiskennis hebt van SQL en relaties tussen tabellen, zoals "een-op-veel" en "veel-op-een".

Daarnaast is voorkennis nodig over de `Forms` van Netuno en hoe deze zijn georganiseerd om het maximale uit DB Form te halen.

## Inleiding

Bij softwareontwikkeling moeten we vaak informatie uit een database halen, en dat met pure SQL doen maakt het geheel vaak omvangrijk en stressvol. De Query verandert het opbouwen van SQL-query's in een intuïtieve en stressvrije ervaring. Hiermee kunt u krachtige query's maken met gebruiksvriendelijke methoden die de complexiteit van ruwe SQL abstraheren en een queryontwikkelingsbenadering bieden die aansluit bij uw denkproces.

## Hoe het werkt

De kern van DB Form is de mogelijkheid om SQL-opdrachten te structureren met objecten en methoden. In plaats van de SQL-opdrachten rechtstreeks te schrijven, stelt DB Form u in staat een objectgeoriënteerd mechanisme te gebruiken om query's en bewerkingen programmatisch te definiëren.

Elke query of databasebewerking wordt weergegeven als een object.

U maakt instanties van queryklassen die verschillende delen van SQL inkapselen, zoals selectie, filtering, groepering, enz. En u voert ook de bewerkingen uit om records te verwijderen, in te voegen en bij te werken.

## Initialisatie

Alles begint met de initialisatie van DB Form, die moet weten wat de naam van het basis- of hoofdformulier is dat wordt gebruikt. De formulieren in Netuno vertegenwoordigen namelijk altijd tabellen in de database, dus het is hetzelfde als zeggen wat de basistabel of de hoofdtabel is.

In dit voorbeeld starten we DB Form vanuit het formulier/de tabel `mensen`:

```javascript
const dbFormMensen = _db.form("mensen")
```

Met DB Form geïnitialiseerd kunnen we query's of bewerkingen uitvoeren.

## Eenvoudige query

DB Form biedt twee veelgebruikte methoden om gegevens op te halen, naast paginering en distinct-resultaten, namelijk:

- `all` - Alle records als een lijst.
- `first` - Haalt alleen het eerste record op.

Zie de volgende voorbeelden.

Om alle mensen op te halen:

```javascript
const dbMensen = _db.form("mensen")
    .all()
```

Om slechts één persoon op te halen:

```javascript
const dbPersoon = _db.form("mensen")
    .first()
```

## Filters en voorwaarden

Met `where` kunnen we gegevens filteren die aan bepaalde voorwaarden voldoen.

Zie enkele voorbeelden:

```js
const dbPersoon = _db.form("mensen")
    .where(_db.where("mensen_gebruiker_id").equals(_user.id))
    .first()
```

```js
const dbMensen = _db.form("mensen")
    .where(
        _db.where("type").in(_val.list().add("klant").add("beheerder"))
            .and("email").notEqual(null)
    ).all()
```

## Where-vergelijkingen

De `_db.where` levert het object [DBFormWhere](/docs/library/objects/DBFormWhere) dat de volgende vergelijkingsoperaties ondersteunt:

Vergelijkingen met de numerieke en tekstuele operatoren:

-  `equal(...)` of `equals(...)` - Controleert gelijkheid, dat is `=`.
-  `notEqual(...)` of `notEquals(...)` - Of het verschilt van de doorgegeven waarde, dat is `<>`.
-  `greaterThan(...)` - Of het groter is dan de doorgegeven waarde, dat is `>`.
-  `lessThan(...)` - Of het kleiner is dan de doorgegeven waarde, dat is `<`.
-  `greaterOrEqualsThan(...)` - Of het groter dan of gelijk aan de doorgegeven waarde is, dat is `>=`.
-  `lessOrEqualsThan(...)` - Of het kleiner dan of gelijk aan de doorgegeven waarde is, dat is `<=`.

Tekstvoorwaarden met de operator `LIKE`:

-  `startsWith('tekst')` - Of het begint met het opgegeven voorvoegsel, dat is `LIKE '...%'`.
-  `endsWith('tekst')` - Of het eindigt met het opgegeven achtervoegsel, dat is `LIKE '%...'`.
-  `contains('tekst')` - Of het de term bevat, dat is `LIKE '%...%'`.

Voorwaarden met lijsten en de operator `IN`:

-  `in(_val.list()...)` - Of het gelijk is aan een waarde uit de lijst, dat is de voorwaarde `IN (...)`.
-  `notIn(_val.list()...)` - Of het niet gelijk is aan een waarde uit de lijst, dat is de voorwaarde `NOT IN (...)`.

## Praktische queryvoorbeelden

`DB Form` is toegankelijk via de bron `_db.form('formulier')`; eenmaal aangeroepen hebt u de basisquery in handen die kan worden geconfigureerd met de methoden en objecten die daarin beschikbaar zijn.

### Veel-op-een en distinct-resultaten

```javascript
const zoekopdracht = _db.form('mensen')
    .where(
        _db.where('naam').startsWith('jan')
        .and(
             _db.where('email').contains('jan')
             .or('email').endsWith('nl')
         )
    )
    .link('functie', _db.where('code').equal('manager'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'mensen_gebruiker_id',  
            _db.where('mail').startsWith('jan')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('mensen')
            )
        )
    )
    .get("mensen.naam", "mensen_naam")
    .get("mensen.actief", "mensen_actief")
    .get("mensen.uid", "mensen_uid")
    .debug(true)
    .distinct(true)

const resultaten = zoekopdracht.all();
```

In het bovenstaande voorbeeld doen we een query op de tabel `mensen`, waarbij we deze relateren aan nog twee andere tabellen, `functie` en `netuno_user`, waarbij `functie` via de methode `link` wordt gerelateerd en `netuno_user` via de `join`. Het is zichtbaar dat `link` veel eenvoudiger is dan `join`; dat komt doordat `link` de relatie van het `Form` van Netuno hergebruikt om de relatie te mappen, terwijl `join` alleen de informatie gebruikt die in de methode is opgegeven. U kunt ook de overige gebruikte methoden en objecten zien, zoals:

- `where` : Object dat wordt geleverd om voorwaarden voor een tabel op te bouwen.
- `link` : Methode die de hoofdtabel relateert aan een andere tabel met de criteria van het `Form` van Netuno.
- `join` : Methode die een relatieobject tussen tabellen ontvangt.
- `get` : Methode die definieert welke velden in de query worden geretourneerd.
- `manyToOne` : Object dat het type relatie tussen tabellen definieert, in dit geval een relatie van het type `Many To One`.
- `debug` : Methode die bepaalt of de opgebouwde query in de console wordt afgedrukt.
- `distinct` : Methode die bepaalt of de opdracht `DISTINCT` op de query wordt toegepast.
- `all` : Methode die de query uitvoert en de resultaten als een lijst retourneert.

> De methode `link` mag alleen worden gebruikt wanneer de tabellen al een relatie hebben via het `Form` van Netuno.

### Eerste record met relatie en sortering

```javascript
const zoekopdracht = _db.form('mensen')
    .where(
        _db.where('naam').startsWith('jan')
        .and('email').in(
            _val.list().add('eerste@mail.nl').add('tweede@mail.nl'))
    )
    .link('functie')
    .get("mensen.naam", "mensen_naam")
    .get("mensen.actief", "mensen_actief")
    .get("functie.code", "functie_code")
    .order('mensen.leeftijd', 'desc')
    .debug(true)

const eersteResultaat = zoekopdracht.first();
```
Aan het einde van het bovenstaande voorbeeld roepen we de methode `first()` aan; deze retourneert het eerste voorkomen dat bij de uitvoering van de query is gevonden. Als er geen wordt gevonden, retourneert deze `null`.

### Paginering

```javascript
const zoekopdracht = _db.form('mensen')
    .link(
        'functie', 
        _db.link('taak')
    )
    .get("mensen.naam", "mensen_naam")
    .get("mensen.actief", "mensen_actief")
    .get("functie.code", "functie_code")
    .group("mensen.id")
    .debug(true)

const pagina = zoekopdracht.page(_db.pagination(1, 10));
```

> Het paginanummer in het object Pagination begint bij 1, dus het bovenstaande voorbeeld is equivalent aan: `offset = 0` en `limit = 10`.  

Aan het einde van het bovenstaande voorbeeld roepen we de methode `page()` aan en geven we als parameter het object `pagination` mee dat de pagineringsvoorkeuren bevat. Deze retourneert een pagina-object met de equivalente attributen, bijvoorbeeld:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"functie_code": "stagiair",
			"mensen_actief": true,
			"mensen_naam": "Piet Jansen"
		},
		{
			"functie_code": "manager",
			"mensen_actief": true,
			"mensen_naam": "Jan de Vries"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## Records invoegen

Om gegevens in de database in te voegen gebruiken we de methode `insert`, bijvoorbeeld:

```javascript
const dbPersoonIngevoegd = _db.form("mensen")
    .set("naam", "Jan de Vries")
    .set("email", "jan@mail.nl")
    .insert();
```

Met het resultaat van `insert` kunnen we het id opvragen van het record dat in de database is ingevoegd.

Daarom verkrijgt u in `dbPersoonIngevoegd` het `id` van het ingevoegde record als volgt:

```javascript
_log.info("Mensen-ID ingevoegd: "+ dbPersoonIngevoegd.getInt('id'))
```

## Records bewerken

Via het DB Form-object kunt u de records van de query eenvoudig en intuïtief bijwerken.

```javascript
_db.form('mensen')
    .link(
        'functie',
        _db.where('code').equal('stagiair')
    )
    .set("naam", "nieuwe naam")
    .set("email", "mijnnieuweemail@mail.nl")
    .update();
```

> `Belangrijk`. De methode `update()` werkt alle voorkomens van de query bij, dus let op bij gebruik.

> Daarnaast kunt u andere methoden combineren, zoals `order()` en `limit()`, om uw query's te verbeteren.

## Records verwijderen

DB Form stelt u ook in staat om records die door de query worden geretourneerd eenvoudig te verwijderen.

```javascript
_db.form('mensen')
    .link(
        'functie',
        _db.where('code').equal('stagiair')
    )
    .delete();
```

> `Belangrijk`. De methode `delete()` verwijdert alle voorkomens van de query, dus let op bij gebruik.

> Net als bij de andere methoden kunt u andere methoden combineren, zoals `order()` en `limit()`, om de resultaten te verbeteren.