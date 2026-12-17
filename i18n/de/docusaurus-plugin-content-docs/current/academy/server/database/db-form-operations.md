---
id: db-form-operations
title: Form und Datenbankoperationen
sidebar_label: DB Form
---

## Bevor Sie beginnen

Bevor Sie fortfahren, stellen Sie sicher, dass Sie Grundkenntnisse in SQL sowie in Beziehungen zwischen Tabellen wie „eins zu vielen“ und „vielen zu einem“ haben.

Darüber hinaus sind Vorkenntnisse über die `Forms` von Netuno und deren Organisation erforderlich, um das Maximum aus dem DB Form herauszuholen.

## Einleitung

In der Softwareentwicklung müssen wir häufig Informationen aus Datenbanken abrufen, und dies mit reinem SQL zu tun, macht die Dinge oft massiv und stressig. Die Query verwandelt die Konstruktion von SQL-Abfragen in eine intuitive und stressfreie Erfahrung. Mit ihr können Sie leistungsstarke Abfragen mithilfe benutzerfreundlicher Methoden erstellen, die die Komplexität von rohem SQL abstrahieren und einen Ansatz zur Abfrageentwicklung liefern, der mit Ihrem Denkfluss übereinstimmt.

## Funktionsweise

Im Kern des DB Form steht die Fähigkeit, SQL-Befehle mithilfe von Objekten und Methoden zu strukturieren. Anstatt die SQL-Befehle direkt zu schreiben, ermöglicht das DB Form die Verwendung eines objektorientierten Mechanismus, um Abfragen und Operationen programmatisch zu definieren.

Jede Abfrage oder Datenbankoperation wird als Objekt dargestellt.

Sie erstellen Instanzen von Abfrageklassen, die verschiedene Teile von SQL kapseln, wie Auswahl, Filterung, Gruppierung usw. Und Sie führen auch die Operationen zum Löschen, Einfügen und Aktualisieren von Datensätzen aus.

## Initialisierung

Alles beginnt mit der Initialisierung des DB Form, das wissen muss, welcher Basis- oder Hauptformularname verwendet wird. Das heißt, die Formulare in Netuno repräsentieren immer Tabellen in der Datenbank. Daher ist es gleichbedeutend damit, welche Basistabelle oder Haupttabelle verwendet wird.

In diesem Beispiel initialisieren wir das DB Form ausgehend vom Formular/der Tabelle `personen`:

```javascript
const dbFormPersonen = _db.form("personen")
```

Mit dem initialisierten DB Form können wir Abfragen oder Operationen durchführen.

## Einfache Abfrage

Das DB Form bietet zwei sehr gebräuchliche Methoden zur Datenermittlung, zusätzlich zur Paginierung und zu unterschiedlichen Ergebnissen:

- `all` – Alle Datensätze als Liste.
- `first` – Ruft nur den ersten Datensatz ab.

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

Mit `where` können wir die Daten filtern, die bestimmte Bedingungen erfüllen.

Sehen Sie sich einige Beispiele an:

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

Die `_db.where` liefert das Objekt [DBFormWhere](/docs/library/objects/DBFormWhere), das die folgenden Vergleichsoperationen unterstützt:

Vergleiche mit numerischen und textuellen Operatoren:

- `equal(...)` oder `equals(...)` – Prüft die Gleichheit, also `=`.
- `notEqual(...)` oder `notEquals(...)` – Prüft, ob der Wert ungleich dem übergebenen Wert ist, also `<>`.
- `greaterThan(...)` – Prüft, ob der Wert größer als der übergebene Wert ist, also `>`.
- `lessThan(...)` – Prüft, ob der Wert kleiner als der übergebene Wert ist, also `<`.
- `greaterOrEqualsThan(...)` – Prüft, ob der Wert größer oder gleich dem übergebenen Wert ist, also `>=`.
- `lessOrEqualsThan(...)` – Prüft, ob der Wert kleiner oder gleich dem übergebenen Wert ist, also `<=`.

Textbedingungen mit dem Operator `LIKE`:

- `startsWith('text')` – Prüft, ob der Wert mit dem angegebenen Präfix beginnt, also `LIKE '...%'`.
- `endsWith('text')` – Prüft, ob der Wert mit dem angegebenen Suffix endet, also `LIKE '%...'`.
- `contains('text')` – Prüft, ob der Wert den Begriff enthält, also `LIKE '%...%'`.

Bedingungen mit Listen und dem Operator `IN`:

- `in(_val.list()...)` – Prüft, ob der Wert gleich einem Wert aus der Liste ist, also die Bedingung `IN (...)`.
- `notIn(_val.list()...)` – Prüft, ob der Wert ungleich allen Werten aus der Liste ist, also die Bedingung `NOT IN (...)`.

## Praktische Abfragebeispiele

Das `DB Form` ist über die Ressource `_db.form('form')` zugänglich. Sobald sie aufgerufen wurde, haben Sie die Basisabfrage in der Hand, die mit den verfügbaren Methoden und Objekten konfiguriert werden kann.

### Viele-zu-Eins und unterschiedliche Ergebnisse

```javascript
const abfrage = _db.form('personen')
    .where(
        _db.where('name').startsWith('jail')
        .and(
             _db.where('email').contains('jai')
             .or('email').endsWith('com')
         )
    )
    .link('beruf', _db.where('code').equal('manager'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'personen_benutzer_id',  
            _db.where('mail').startsWith('jai')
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

Im obigen Beispiel führen wir eine Abfrage für die Tabelle `personen` durch und verknüpfen sie mit zwei weiteren Tabellen, `beruf` und `netuno_user`. Dabei wird `beruf` über die Methode `link` verknüpft und `netuno_user` über `join`. Es ist erkennbar, dass `link` deutlich einfacher als `join` ist, weil `link` die Beziehung des Netuno-`Form` wiederverwendet, um die Relation abzubilden, während `join` nur die im Methode angegebenen Informationen verwendet. Ebenso sind die weiteren verwendeten Methoden und Objekte erkennbar:

- `where`: Objekt zur Erstellung von Bedingungen für eine Tabelle.
- `link`: Methode, die die Haupttabelle mit einer anderen Tabelle unter Verwendung der Kriterien des Netuno-`Form` verknüpft.
- `join`: Methode, die ein Beziehungsobjekt zwischen Tabellen erhält.
- `get`: Methode, die festlegt, welche Felder in der Abfrage zurückgegeben werden.
- `manyToOne`: Objekt, das den Beziehungstyp zwischen Tabellen definiert, in diesem Fall eine Beziehung vom Typ `Many To One`.
- `debug`: Methode, die bestimmt, ob die erstellte Abfrage in der Konsole ausgegeben wird.
- `distinct`: Methode, die bestimmt, ob der Befehl `DISTINCT` auf die Abfrage angewendet wird.
- `all`: Methode, die die Abfrage ausführt und die Ergebnisse als Liste zurückgibt.

> Die Methode `link` sollte nur verwendet werden, wenn die Tabellen bereits über das Netuno-`Form` miteinander in Beziehung stehen.

### Erster Datensatz mit Beziehung und Sortierung

```javascript
const abfrage = _db.form('personen')
    .where(
        _db.where('name').startsWith('jail')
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
Am Ende des obigen Beispiels rufen wir die Methode `first()` auf. Diese gibt das erste bei der Ausführung der Abfrage gefundene Vorkommen zurück. Wird keines gefunden, wird `null` zurückgegeben.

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

> Die Seitennummer im Pagination-Objekt beginnt bei 1, daher entspricht das obige Beispiel: `offset = 0` und `limit = 10`.

Am Ende des obigen Beispiels rufen wir die Methode `page()` auf und übergeben als Parameter das Objekt `pagination`, das die Paginierungseinstellungen enthält. Diese gibt ein Seitenobjekt mit den entsprechenden Attributen zurück, zum Beispiel:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"beruf_code": "praktikant",
			"personen_aktiv": true,
			"personen_name": "Junior Freitas"
		},
		{
			"beruf_code": "manager",
			"personen_aktiv": true,
			"personen_name": "Caio Andrade"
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
    .set("name", "Caio Andrade")
    .set("email", "caio@mail.com")
    .insert();
```

Mit dem Ergebnis von `insert` können wir die ID des in die Datenbank eingefügten Datensatzes abrufen.

Daher erhält man in `dbPersonEingefuegt` die `id` des eingefügten Datensatzes wie folgt:

```javascript
_log.info("Eingefügte Personen-ID: "+ dbPersonEingefuegt.getInt('id'))
```

## Datensätze bearbeiten

Über das DB-Form-Objekt können Sie die Datensätze der Abfrage einfach und intuitiv aktualisieren.

```javascript
_db.form('personen')
    .link(
        'beruf',
        _db.where('code').equal('praktikant')
    )
    .set("name", "neuer Name")
    .set("email", "meine.neue.email@mail.com")
    .update();
```

> `Wichtig`. Die Methode `update()` aktualisiert alle Vorkommen der Abfrage, seien Sie daher bei der Verwendung vorsichtig.

> Darüber hinaus können Sie weitere Methoden wie `order()` und `limit()` kombinieren, um Ihre Abfragen zu verbessern.

## Datensätze löschen

Das DB Form ermöglicht es Ihnen auch, die in der Abfrage zurückgegebenen Datensätze auf einfache Weise zu löschen.

```javascript
_db.form('personen')
    .link(
        'beruf',
        _db.where('code').equal('praktikant')
    )
    .delete();
```

> `Wichtig`. Die Methode `delete()` löscht alle Vorkommen der Abfrage, seien Sie daher bei der Verwendung vorsichtig.

> Wie bei den anderen Methoden ist es möglich, weitere Methoden wie `order()` und `limit()` zu kombinieren, um die Ergebnisse zu verbessern.