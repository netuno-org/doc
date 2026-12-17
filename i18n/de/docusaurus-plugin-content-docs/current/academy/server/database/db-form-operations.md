---
id: db-form-operations
title: Formular und Datenbankoperationen
sidebar_label: DB Form
---

## Bevor Sie beginnen

Stellen Sie vor dem Fortfahren sicher, dass Sie Grundkenntnisse in SQL und Tabellenbeziehungen wie „Eins-zu-vielen“ und „Vielen-zu-eins“ haben.

Darüber hinaus sind Vorkenntnisse über die `Forms` von Netuno und deren Organisation erforderlich, um das Maximum aus DB Form herauszuholen.

## Einführung

In der Softwareentwicklung müssen wir oft Informationen aus einer Datenbank abrufen, und dies mit reinem SQL zu tun, macht die Sache ziemlich aufwendig und stressig. Query verwandelt den Aufbau von SQL-Abfragen in eine intuitive und stressfreie Erfahrung. Damit können Sie leistungsstarke Abfragen mit benutzerfreundlichen Methoden erstellen, die die Komplexität von rohem SQL abstrahieren und einen Ansatz zur Abfrageentwicklung liefern, der sich an Ihrem Denkprozess orientiert.

## Funktionsweise

Im Kern von DB Form steht die Fähigkeit, SQL-Befehle mithilfe von Objekten und Methoden zu strukturieren. Anstatt SQL-Befehle direkt zu schreiben, ermöglicht DB Form die Verwendung eines objektorientierten Mechanismus, um Abfragen und Operationen programmatisch zu definieren.

Jede Abfrage oder Datenbankoperation wird als Objekt dargestellt.

Sie erstellen Instanzen von Abfrageklassen, die verschiedene Teile von SQL kapseln, wie Auswahl, Filterung, Gruppierung usw. Außerdem führen Sie Operationen zum Löschen, Einfügen und Aktualisieren von Datensätzen aus.

## Initialisierung

Alles beginnt mit der Initialisierung von DB Form, das wissen muss, wie der Name des Basis- oder Hauptformulars lautet, das verwendet wird. Mit anderen Worten: Formulare in Netuno repräsentieren immer Datenbanktabellen, daher ist es dasselbe, als würde man die Basistabelle oder Haupttabelle angeben.

In diesem Beispiel initialisieren wir DB Form über das Formular/die Tabelle `personen`:

```javascript
const dbFormPersonen = _db.form("personen")
```

Nachdem DB Form initialisiert wurde, können wir Abfragen oder Operationen ausführen.

## Einfache Abfrage

DB Form bietet zwei sehr gängige Methoden zum Abrufen von Daten, zusätzlich zu Paginierung und eindeutigen Ergebnissen, nämlich:

- `all` - Alle Datensätze als Liste.
- `first` - Ruft nur den ersten Datensatz ab.

Sehen Sie sich die folgenden Beispiele an.

Um alle Personen abzurufen:

```javascript
const dbPersonenListe = _db.form("personen")
    .all()
```

Um nur eine Person abzurufen:

```javascript
const dbPerson = _db.form("personen")
    .first()
```

## Filter und Bedingungen

Mit `where` können wir Daten filtern, die bestimmte Bedingungen erfüllen.

Hier einige Beispiele:

```js
const dbPerson = _db.form("personen")
    .where(_db.where("personen_benutzer_id").equals(_user.id))
    .first()
```

```js
const dbPersonenListe = _db.form("personen")
    .where(
        _db.where("typ").in(_val.list().add("kunde").add("admin"))
            .and("email").notEqual(null)
    ).all()
```

## Where-Vergleiche

`_db.where` liefert das Objekt [DBFormWhere](/docs/library/objects/DBFormWhere), das die folgenden Vergleichsoperationen unterstützt:

Vergleiche mit numerischen und textuellen Operatoren:

-  `equal(...)` oder `equals(...)` - Prüft Gleichheit; entspricht `=`.
-  `notEqual(...)` oder `notEquals(...)` - Ob es sich vom übergebenen Wert unterscheidet; entspricht `<>`.
-  `greaterThan(...)` - Ob es größer als der übergebene Wert ist; entspricht `>`.
-  `lessThan(...)` - Ob es kleiner als der übergebene Wert ist; entspricht `<`.
-  `greaterOrEqualsThan(...)` - Ob es größer oder gleich dem übergebenen Wert ist; entspricht `>=`.
-  `lessOrEqualsThan(...)` - Ob es kleiner oder gleich dem übergebenen Wert ist; entspricht `<=`.

Textbedingungen mit dem Operator `LIKE`:

-  `startsWith('text')` - Ob es mit dem angegebenen Präfix beginnt; entspricht `LIKE '...%'`.
-  `endsWith('text')` - Ob es mit dem angegebenen Suffix endet; entspricht `LIKE '%...'`.
-  `contains('text')` - Ob es den Begriff enthält; entspricht `LIKE '%...%'`.

Bedingungen mit Listen und dem Operator `IN`:

-  `in(_val.list()...)` - Ob es einem beliebigen Wert in der Liste entspricht; entspricht der Bedingung `IN (...)`.
-  `notIn(_val.list()...)` - Ob es keinem Wert in der Liste entspricht; entspricht der Bedingung `NOT IN (...)`.

## Praktische Abfragebeispiele

`DB Form` ist über die Ressource `_db.form('form')` erreichbar; nach dem Aufruf haben Sie die Basisabfrage zur Hand, die mit den verfügbaren Methoden und Objekten konfiguriert werden kann.

### Viele-zu-eins und eindeutige Ergebnisse

```javascript
const abfrage = _db.form('personen')
    .where(
        _db.where('name').startsWith('max')
        .and(
             _db.where('email').contains('max')
             .or('email').endsWith('com')
         )
    )
    .link('beruf', _db.where('code').equal('manager'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'personen_benutzer_id',  
            _db.where('mail').startsWith('max')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'gruppe_id',
                _db.where('code').equal('personen')
            )
        )
    )
    .get("personen.name", "personen_name")
    .get("personen.aktiv", "personen_aktiv")
    .get("personen.uid", "personen_uid")
    .debug(true)
    .distinct(true)

const ergebnisse = abfrage.all();
```

Im obigen Beispiel führen wir eine Abfrage für die Tabelle `personen` durch und verknüpfen sie mit zwei weiteren Tabellen, `beruf` und `netuno_user`, wobei `beruf` über die Methode `link` und `netuno_user` über `join` verknüpft wird. Es ist zu erkennen, dass `link` viel einfacher ist als `join`, weil `link` die Beziehung des Netuno-Formulars wiederverwendet, um die Relation abzubilden, während `join` nur die in der Methode angegebenen Informationen verwendet. Ebenso sind die weiteren verwendeten Methoden und Objekte erkennbar, wie:

- `where` : Objekt zum Erstellen von Bedingungen für eine Tabelle.
- `link` : Methode, die die Haupttabelle anhand der Kriterien des Netuno-Formulars mit einer anderen Tabelle verknüpft.
- `join` : Methode, die ein Tabellenbeziehungsobjekt entgegennimmt.
- `get` : Methode, die festlegt, welche Felder in der Abfrage zurückgegeben werden.
- `manyToOne` : Objekt, das den Typ der Beziehung zwischen Tabellen definiert, in diesem Fall eine `Many To One`-Beziehung.
- `debug` : Methode, die festlegt, ob die aufgebaute Abfrage in der Konsole ausgegeben wird.
- `distinct` : Methode, die festlegt, ob der Befehl `DISTINCT` auf die Abfrage angewendet wird.
- `all` : Methode, die die Abfrage ausführt und die Ergebnisse als Liste zurückgibt.

> Die Methode `link` sollte nur verwendet werden, wenn die Tabellen bereits über das Netuno-Formular in Beziehung stehen.

### Erster Datensatz mit Beziehung und Sortierung

```javascript
const abfrage = _db.form('personen')
    .where(
        _db.where('name').startsWith('max')
        .and('email').in(
            _val.list().add('erste@mail.com').add('zweite@mail.com'))
    )
    .link('beruf')
    .get("personen.name", "personen_name")
    .get("personen.aktiv", "personen_aktiv")
    .get("beruf.code", "beruf_code")
    .order('personen.alter', 'desc')
    .debug(true)

const erstesErgebnis = abfrage.first();
```
Am Ende des obigen Beispiels rufen wir die Methode `first()` auf. Sie gibt das erste bei der Ausführung der Abfrage gefundene Vorkommen zurück; wird keines gefunden, wird `null` zurückgegeben.

### Paginierung

```javascript
const abfrage = _db.form('personen')
    .link(
        'beruf', 
        _db.link('aufgabe')
    )
    .get("personen.name", "personen_name")
    .get("personen.aktiv", "personen_aktiv")
    .get("beruf.code", "beruf_code")
    .group("personen.id")
    .debug(true)

const seite = abfrage.page(_db.pagination(1, 10));
```

> Die Seitennummer im Objekt Pagination beginnt bei 1, daher entspricht das obige Beispiel: `offset = 0` und `limit = 10`.  

Am Ende des obigen Beispiels rufen wir die Methode `page()` auf und übergeben als Parameter das Objekt `pagination`, das die Paginierungseinstellungen enthält. Sie gibt ein Seitenobjekt mit den entsprechenden Attributen zurück, zum Beispiel:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"beruf_code": "trainee",
			"personen_aktiv": true,
			"personen_name": "Erika Mustermann"
		},
		{
			"beruf_code": "manager",
			"personen_aktiv": true,
			"personen_name": "Max Mustermann"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## Datensätze einfügen

Zum Einfügen von Daten in die Datenbank verwenden wir die Methode `insert`, zum Beispiel:

```javascript
const dbPersonEingefuegt = _db.form("personen")
    .set("name", "Max Mustermann")
    .set("email", "max@mail.com")
    .insert();
```

Mit dem Ergebnis von `insert` können wir die ID des in die Datenbank eingefügten Datensatzes abrufen.

Daher erhält man aus `dbPersonEingefuegt` die `id` des eingefügten Datensatzes wie folgt:

```javascript
_log.info("Eingefügte Personen-ID: "+ dbPersonEingefuegt.getInt('id'))
```

## Datensätze bearbeiten

Über das DB-Form-Objekt können Sie die Datensätze der Abfrage einfach und intuitiv aktualisieren.

```javascript
_db.form('personen')
    .link(
        'beruf',
        _db.where('code').equal('trainee')
    )
    .set("name", "neuer Name")
    .set("email", "meineneueemail@mail.com")
    .update();
```

> `Wichtig`. Die Methode `update()` aktualisiert alle Vorkommen der Abfrage, seien Sie daher vorsichtig bei ihrer Verwendung.

> Darüber hinaus können Sie andere Methoden wie `order()` und `limit()` kombinieren, um Ihre Abfragen zu verbessern.

## Datensätze löschen

DB Form ermöglicht es Ihnen außerdem, die von der Abfrage zurückgegebenen Datensätze auf einfache Weise zu löschen.

```javascript
_db.form('personen')
    .link(
        'beruf',
        _db.where('code').equal('trainee')
    )
    .delete();
```

> `Wichtig`. Die Methode `delete()` löscht alle Vorkommen der Abfrage, seien Sie daher vorsichtig bei ihrer Verwendung.

> Wie bei den anderen können Sie auch hier andere Methoden wie `order()` und `limit()` kombinieren, um die Ergebnisse zu verbessern.