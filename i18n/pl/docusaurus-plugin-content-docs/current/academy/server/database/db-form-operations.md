---
id: db-form-operations
title: Formularz i operacje bazodanowe
sidebar_label: DB Form
---

## Zanim zaczniesz

Zanim przejdziesz dalej, upewnij się, że masz podstawy SQL oraz relacji między tabelami, takich jak „jeden do wielu” i „wiele do jednego”.

Ponadto potrzebna jest wcześniejsza znajomość `Forms` Netuno i sposobu ich organizacji, aby w pełni wykorzystać DB Form.

## Wprowadzenie

W tworzeniu oprogramowania często potrzebujemy pobierać informacje z bazy danych, a robienie tego za pomocą czystego SQL sprawia, że rzeczy stają się masywne i stresujące. Query przekształca budowanie zapytań SQL w intuicyjne i wolne od stresu doświadczenie. Dzięki niemu możesz tworzyć potężne zapytania za pomocą przyjaznych metod, które abstrahują złożoność surowego SQL, dostarczając podejście do tworzenia zapytań zgodne z Twoim tokiem myślenia.

## Jak to działa

W sercu DB Form leży możliwość strukturyzowania poleceń SQL za pomocą obiektów i metod. Zamiast pisać polecenia SQL bezpośrednio, DB Form pozwala używać mechanizmu obiektowego do definiowania zapytań i operacji w sposób programistyczny.

Każde zapytanie lub operacja bazodanowa jest reprezentowana jako obiekt.

Tworzysz instancje klas zapytań, które enkapsulują różne części SQL, takie jak selekcja, filtrowanie, grupowanie itp. Wykonujesz także operacje usuwania, wstawiania i aktualizowania rekordów.

## Inicjalizacja

Wszystko zaczyna się od inicjalizacji DB Form, który musi wiedzieć, jaka będzie nazwa formularza bazowego lub głównego, który zostanie użyty, czyli formularze w Netuno zawsze reprezentują tabele w bazie danych, więc to to samo, co powiedzieć, która jest tabela bazowa lub główna.

W tym przykładzie inicjujemy DB Form od formularza/tabeli `osoby`:

```javascript
const dbFormOsoby = _db.form("osoby")
```

Po zainicjowaniu DB Form możemy wykonywać zapytania lub operacje.

## Proste zapytanie

DB Form udostępnia dwie bardzo popularne metody pobierania danych, oprócz paginacji i wyników odrębnych, są to:

- `all` - Wszystkie rekordy jako lista.
- `first` - Pobiera tylko pierwszy rekord.

Zobacz poniższe przykłady.

Aby pobrać wszystkie osoby:

```javascript
const dbOsoby = _db.form("osoby")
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
const dbOsoby = _db.form("osoby")
    .where(
        _db.where("typ").in(_val.list().add("klient").add("administrator"))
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

-  `startsWith('text')` - Czy zaczyna się od określonego prefiksu, to `LIKE '...%'`.
-  `endsWith('text')` - Czy kończy się określonym sufiksem, to `LIKE '%...'`.
-  `contains('text')` - Czy zawiera termin, to `LIKE '%...%'`.

Warunki z listami z operatorem `IN`:

-  `in(_val.list()...)` - Czy jest równe którejś wartości z listy, to warunek `IN (...)`.
-  `notIn(_val.list()...)` - Czy nie jest równe żadnej wartości z listy, to warunek `NOT IN (...)`.

## Praktyczne przykłady zapytań

`DB Form` jest dostępny za pomocą zasobu `_db.form('form')`; po wywołaniu masz w rękach bazowe zapytanie, które można skonfigurować za pomocą dostępnych w nim metod i obiektów.

### Wiele do jednego i wyniki odrębne

```javascript
const zapytanie = _db.form('osoby')
    .where(
        _db.where('nazwa').startsWith('jan')
        .and(
             _db.where('email').contains('ja')
             .or('email').endsWith('com')
         )
    )
    .link('praca', _db.where('kod').equal('kierownik'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'osoby_uzytkownik_id',  
            _db.where('mail').startsWith('ja')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('osoby')
            )
        )
    )
    .get("osoby.nazwa", "osoby_nazwa")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("osoby.uid", "osoby_uid")
    .debug(true)
    .distinct(true)

const wyniki = zapytanie.all();
```

W powyższym przykładzie wykonujemy zapytanie do tabeli `osoby`, łącząc je z dwiema innymi tabelami, `praca` i `netuno_user`, gdzie `praca` jest łączona przez metodę `link`, a `netuno_user` przez `join`. Można zauważyć, że `link` jest znacznie prostszy niż `join`, ponieważ `link` wykorzystuje relację z `Form` Netuno do zmapowania związku, podczas gdy `join` używa tylko informacji podanych w metodzie. Można także zauważyć pozostałe użyte metody i obiekty, takie jak:

- `where` : Obiekt udostępniony do budowania warunków dla tabeli.
- `link` : Metoda, która łączy tabelę główną z inną tabelą, używając kryteriów `Form` Netuno.
- `join` : Metoda, która przyjmuje obiekt relacji między tabelami.
- `get` : Metoda, która określa, jakie pola zostaną zwrócone w zapytaniu.
- `manyToOne` : Obiekt, który określa typ relacji między tabelami, w tym przypadku relację typu `Many To One`.
- `debug` : Metoda, która określa, czy zbudowane zapytanie zostanie wydrukowane w konsoli.
- `distinct` : Metoda, która określa, czy polecenie `DISTINCT` zostanie zastosowane do zapytania.
- `all` : Metoda, która wykonuje zapytanie i zwraca wyniki w formie listy.

> Metodę `link` należy stosować tylko wtedy, gdy tabele mają już relację za pośrednictwem `Form` Netuno.

### Pierwszy rekord z relacją i sortowaniem

```javascript
const zapytanie = _db.form('osoby')
    .where(
        _db.where('nazwa').startsWith('jan')
        .and('email').in(
            _val.list().add('pierwszy@mail.com').add('drugi@mail.com'))
    )
    .link('praca')
    .get("osoby.nazwa", "osoby_nazwa")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("praca.kod", "praca_kod")
    .order('osoby.wiek', 'desc')
    .debug(true)

const pierwszyWynik = zapytanie.first();
```
Na końcu powyższego przykładu wywołujemy metodę `first()`, która zwraca pierwsze wystąpienie znalezione podczas wykonywania zapytania; jeśli nie znajdzie żadnego, zwróci `null`.

### Paginacja

```javascript
const zapytanie = _db.form('osoby')
    .link(
        'praca', 
        _db.link('zadanie')
    )
    .get("osoby.nazwa", "osoby_nazwa")
    .get("osoby.aktywny", "osoby_aktywny")
    .get("praca.kod", "praca_kod")
    .group("osoby.id")
    .debug(true)

const strona = zapytanie.page(_db.pagination(1, 10));
```

> Numer strony w obiekcie Pagination zaczyna się od 1, więc powyższy przykład jest równoważny: `offset = 0` i `limit = 10`.

Na końcu powyższego przykładu wywołujemy metodę `page()`, przekazując jako parametr obiekt `pagination`, który zawiera preferencje paginacji. Zwróci ona obiekt strony z odpowiednimi atrybutami, na przykład:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"praca_kod": "stażysta",
			"osoby_aktywny": true,
			"osoby_nazwa": "Jan Kowalski"
		},
		{
			"praca_kod": "kierownik",
			"osoby_aktywny": true,
			"osoby_nazwa": "Piotr Nowak"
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
    .set("nazwa", "Piotr Nowak")
    .set("email", "piotr@mail.com")
    .insert();
```

Z wynikiem `insert` możemy uzyskać id rekordu, który został wstawiony do bazy danych.

Zatem w `dbOsobaWstawiona` uzyskuje się `id` wstawionego rekordu w następujący sposób:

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
    .set("nazwa", "nowa nazwa")
    .set("email", "mojnowyemail@mail.com")
    .update();
```

> `Ważne`. Metoda `update()` zaktualizuje wszystkie wystąpienia zapytania, więc zachowaj ostrożność podczas jej używania.

> Ponadto możesz użyć innych metod łączonych, takich jak `order()` i `limit()`, aby ulepszyć swoje zapytania.

## Usuwanie rekordów

DB Form pozwala również w prosty sposób usuwać rekordy zwrócone w zapytaniu.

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