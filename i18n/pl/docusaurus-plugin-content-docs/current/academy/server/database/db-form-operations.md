---
id: db-form-operations
title: Form i operacje na bazie danych
sidebar_label: DB Form
---

## Zanim zaczniesz

Przed przystąpieniem upewnij się, że znasz SQL oraz relacje między tabelami, takie jak "jeden do wielu" i "wiele do jednego".

Ponadto potrzebna jest wcześniejsza znajomość `Forms` w Netuno i sposobu ich organizacji, aby wydobyć maksimum z DB Form.

## Wprowadzenie

W tworzeniu oprogramowania często potrzebujemy pobierać informacje z bazy danych, a robienie tego za pomocą czystego SQL czyni sprawy dość uciążliwymi i stresującymi. Query zamienia budowanie zapytań SQL w intuicyjne i wolne od stresu doświadczenie. Dzięki niemu możesz tworzyć potężne zapytania za pomocą przyjaznych metod, które abstrahują złożoność surowego SQL, dostarczając podejście do tworzenia zapytań zgodne z Twoim tokiem myślenia.

## Jak to działa

W sercu DB Form leży możliwość strukturyzowania poleceń SQL za pomocą obiektów i metod. Zamiast pisać polecenia SQL bezpośrednio, DB Form pozwala używać mechanizmu obiektowego do programistycznego definiowania zapytań i operacji.

Każde zapytanie lub operacja na bazie danych jest reprezentowana jako obiekt.

Tworzysz instancje klas zapytań, które enkapsulują różne części SQL, takie jak selekcja, filtrowanie, grupowanie itp. Wykonujesz także operacje usuwania, wstawiania i aktualizowania rekordów.

## Inicjalizacja

Wszystko zaczyna się od inicjalizacji DB Form, który musi wiedzieć, jaka będzie nazwa formularza bazowego lub głównego, który zostanie użyty; formularze w Netuno zawsze reprezentują tabele w bazie danych, więc jest to równoznaczne z określeniem tabeli bazowej lub głównej.

W tym przykładzie inicjalizujemy DB Form na podstawie formularza/tabeli `osoby`:

```javascript
const dbFormOsoby = _db.form("osoby")
```

Po zainicjalizowaniu DB Form możemy wykonywać zapytania lub operacje.

## Proste zapytanie

DB Form udostępnia dwie bardzo powszechne metody pobierania danych, oprócz paginacji i wyników DISTINCT, są to:

- `all` - Wszystkie rekordy jako lista.
- `first` - Pobiera tylko pierwszy rekord.

Zobacz poniższe przykłady.

Aby pobrać wszystkie osoby:

```javascript
const dbOsobyLista = _db.form("osoby")
    .all()
```

Aby pobrać tylko jedną osobę:

```javascript
const dbOsoba = _db.form("osoby")
    .first()
```

## Filtry i warunki

Za pomocą where możemy filtrować dane spełniające określone warunki.

Zobacz kilka przykładów:

```js
const dbOsoba = _db.form("osoby")
    .where(_db.where("osoby_uzytkownik_id").equals(_user.id))
    .first()
```

```js
const dbOsobyLista = _db.form("osoby")
    .where(
        _db.where("typ").in(_val.list().add("klient").add("admin"))
            .and("email").notEqual(null)
    ).all()
```

## Porównania Where

`_db.where` udostępnia obiekt [DBFormWhere](/docs/library/objects/DBFormWhere), który obsługuje następujące operacje porównania:

Porównania z operatorami numerycznymi i tekstowymi:

-  `equal(...)` lub `equals(...)` - Sprawdza równość, to `=`.
-  `notEqual(...)` lub `notEquals(...)` - Czy jest różne od przekazanej wartości, to `<>`.
-  `greaterThan(...)` - Czy jest większe od przekazanej wartości, to `>`.
-  `lessThan(...)` - Czy jest mniejsze od przekazanej wartości, to `<`.
-  `greaterOrEqualsThan(...)` - Czy jest większe lub równe przekazanej wartości, to `>=`.
-  `lessOrEqualsThan(...)` - Czy jest mniejsze lub równe przekazanej wartości, to `<=`.

Warunki tekstowe z operatorem `LIKE`:

-  `startsWith('tekst')` - Czy zaczyna się od podanego prefiksu, to `LIKE '...%'`.
-  `endsWith('tekst')` - Czy kończy się podanym sufiksem, to `LIKE '%...'`.
-  `contains('tekst')` - Czy zawiera dany termin, to `LIKE '%...%'`.

Warunki z listami z operatorem `IN`:

-  `in(_val.list()...)` - Czy jest równe którejkolwiek wartości z listy, to warunek `IN (...)`.
-  `notIn(_val.list()...)` - Czy nie jest równe żadnej wartości z listy, to warunek `NOT IN (...)`.

## Praktyczne przykłady zapytań

DB Form jest dostępny poprzez zasób `_db.form('formularz')`; po wywołaniu masz do dyspozycji zapytanie bazowe, które można skonfigurować za pomocą dostępnych metod i obiektów.

### Wiele do jednego i wyniki DISTINCT

```javascript
const zapytanie = _db.form('osoby')
    .where(
        _db.where('imie').startsWith('jan')
        .and(
             _db.where('email').contains('jan')
             .or('email').endsWith('pl')
         )
    )
    .link('praca', _db.where('kod').equal('kierownik'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'osoby_uzytkownik_id',  
            _db.where('mail').startsWith('jan')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('osoby')
            )
        )
    )
    .get("osoby.imie", "osoby_imie")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("osoby.uid", "osoby_uid")
    .debug(true)
    .distinct(true)

const wyniki = zapytanie.all();
```

W powyższym przykładzie wykonujemy zapytanie do tabeli `osoby`, łącząc ją z dwiema innymi tabelami, `praca` i `netuno_user`, gdzie `praca` jest powiązana metodą `link`, a `netuno_user` przez `join`. Można zauważyć, że `link` jest znacznie prostszy niż `join`, ponieważ `link` wykorzystuje relację z `Form` w Netuno do odwzorowania powiązania, podczas gdy `join` używa tylko informacji podanych w metodzie. Można też zauważyć pozostałe użyte metody i obiekty, takie jak:

- `where` : Obiekt udostępniony do budowania warunków dla tabeli.
- `link` : Metoda, która łączy tabelę główną z inną tabelą, używając kryteriów `Form` w Netuno.
- `join` : Metoda, która przyjmuje obiekt relacji między tabelami.
- `get` : Metoda definiująca pola zwracane w zapytaniu.
- `manyToOne` : Obiekt definiujący typ relacji między tabelami, w tym przypadku relację typu `Many To One`.
- `debug` : Metoda określająca, czy zbudowane zapytanie zostanie wydrukowane w konsoli.
- `distinct` : Metoda określająca, czy do zapytania zostanie zastosowana komenda `DISTINCT`.
- `all` : Metoda wykonująca zapytanie i zwracająca wyniki w formie listy.

> Metoda `link` powinna być używana tylko wtedy, gdy tabele mają już relację poprzez `Form` w Netuno.

### Pierwszy rekord z relacją i sortowaniem

```javascript
const zapytanie = _db.form('osoby')
    .where(
        _db.where('imie').startsWith('jan')
        .and('email').in(
            _val.list().add('pierwszy@mail.pl').add('drugi@mail.pl'))
    )
    .link('praca')
    .get("osoby.imie", "osoby_imie")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("praca.kod", "praca_kod")
    .order('osoby.wiek', 'desc')
    .debug(true)

const pierwszyWynik = zapytanie.first();
```
Na końcu powyższego przykładu wywołujemy metodę `first()`; zwraca ona pierwsze wystąpienie znalezione podczas wykonywania zapytania, a jeśli nie znajdzie żadnego, zwróci `null`.

### Paginacja

```javascript
const zapytanie = _db.form('osoby')
    .link(
        'praca', 
        _db.link('zadanie')
    )
    .get("osoby.imie", "osoby_imie")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("praca.kod", "praca_kod")
    .group("osoby.id")
    .debug(true)

const strona = zapytanie.page(_db.pagination(1, 10));
```

> Numer strony w obiekcie Pagination zaczyna się od 1, więc powyższy przykład jest równoważny: `offset = 0` i `limit = 10`.  

Na końcu powyższego przykładu wywołujemy metodę `page()`, przekazując jako parametr obiekt `pagination`, który zawiera preferencje paginacji. Zwróci ona obiekt strony z równoważnymi atrybutami, na przykład:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"praca_kod": "stażysta",
			"osoby_aktywny": true,
			"osoby_imie": "Jan Kowalski"
		},
		{
			"praca_kod": "kierownik",
			"osoby_aktywny": true,
			"osoby_imie": "Anna Nowak"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## Wstawianie rekordów

Aby wstawić dane do bazy danych, używamy metody `insert`, na przykład:

```javascript
const dbOsobaWstawiona = _db.form("osoby")
    .set("imie", "Jan Kowalski")
    .set("email", "jan@mail.pl")
    .insert();
```

Dzięki wynikowi `insert` możemy pobrać id rekordu, który został wstawiony do bazy danych.

Zatem z `dbOsobaWstawiona` można pobrać `id` wstawionego rekordu w następujący sposób:

```javascript
_log.info("ID wstawionej osoby: "+ dbOsobaWstawiona.getInt('id'))
```

## Edytowanie rekordów

Za pomocą obiektu DB Form możesz aktualizować rekordy zapytania w łatwy i intuicyjny sposób.

```javascript
_db.form('osoby')
    .link(
        'praca',
        _db.where('kod').equal('stażysta')
    )
    .set("imie", "nowe imie")
    .set("email", "nowyemail@mail.pl")
    .update();
```

> `Ważne`. Metoda `update()` zaktualizuje wszystkie wystąpienia zapytania, więc zachowaj ostrożność podczas jej używania.

> Ponadto możesz łączyć inne metody, takie jak `order()` i `limit()`, aby ulepszyć zapytania.

## Usuwanie rekordów

DB Form pozwala również w prosty sposób usuwać rekordy zwrócone przez zapytanie.

```javascript
_db.form('osoby')
    .link(
        'praca',
        _db.where('kod').equal('stażysta')
    )
    .delete();
```

> `Ważne`. Metoda `delete()` usunie wszystkie wystąpienia zapytania, więc zachowaj ostrożność podczas jej używania.

> Podobnie jak w pozostałych przypadkach, można łączyć inne metody, takie jak `order()` i `limit()`, aby poprawić wyniki.