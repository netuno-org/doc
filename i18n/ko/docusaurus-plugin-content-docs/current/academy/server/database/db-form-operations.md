---
id: db-form-operations
title: Form과 데이터베이스 연산
sidebar_label: DB Form
---

## 시작하기 전에

진행하기 전에 SQL, 테이블 간 관계(예: "일대다", "다대일")에 대한 기본 지식이 있는지 확인하세요.

또한 Netuno의 `Forms`와 그 구성 방식에 대한 사전 지식이 있어야 DB Form을 최대한 활용할 수 있습니다.

## 소개

소프트웨어 개발에서는 데이터베이스에서 정보를 조회해야 하는 경우가 많으며, 이를 순수 SQL로 작성하면 작업이 방대하고 스트레스가 될 수 있습니다. Query는 SQL 쿼리 구성을 직관적이고 스트레스 없는 경험으로 바꿔줍니다. 이를 통해 복잡한 원시 SQL을 추상화한 친숙한 메서드를 사용하여 강력한 쿼리를 만들 수 있으며, 사고 흐름에 맞는 쿼리 개발 방식을 제공합니다.

## 작동 방식

DB Form의 핵심은 객체와 메서드를 사용하여 SQL 명령을 구조화하는 기능입니다. SQL 명령을 직접 작성하는 대신, DB Form은 객체 지향 메커니즘을 사용하여 쿼리와 연산을 프로그래밍 방식으로 정의할 수 있게 해줍니다.

각 쿼리 또는 데이터베이스 연산은 객체로 표현됩니다.

선택, 필터링, 그룹화 등 SQL의 다양한 부분을 캡슐화하는 쿼리 클래스의 인스턴스를 생성합니다. 또한 레코드 삭제, 삽입, 업데이트 연산도 실행합니다.

## 초기화

모든 것은 DB Form 초기화로 시작됩니다. DB Form은 사용할 기본 또는 주요 폼 이름을 알아야 하며, Netuno의 폼은 항상 데이터베이스의 테이블을 나타내므로 기본 테이블 또는 주요 테이블이 무엇인지 말하는 것과 같습니다.

다음 예제에서는 폼/테이블 `people`에서 DB Form을 초기화합니다:

```javascript
const dbFormPeople = _db.form("people")
```

DB Form을 초기화하면 조회나 연산을 수행할 수 있습니다.

## 간단한 조회

DB Form은 페이지네이션과 중복 제거 결과 외에도 데이터를 얻는 데 매우 일반적인 두 가지 메서드를 제공합니다:

- `all` - 모든 레코드를 목록으로 반환합니다.
- `first` - 첫 번째 레코드만 가져옵니다.

다음 예제를 참조하세요.

모든 사람을 가져오려면:

```javascript
const dbPeoples = _db.form("people")
    .all()
```

한 사람만 가져오려면:

```javascript
const dbPeople = _db.form("people")
    .first()
```

## 필터와 조건

where를 사용하여 특정 조건을 충족하는 데이터를 필터링할 수 있습니다.

몇 가지 예를 참조하세요:

```js
const dbPeople = _db.form("people")
    .where(_db.where("people_user_id").equals(_user.id))
    .first()
```

```js
const dbPeoples = _db.form("people")
    .where(
        _db.where("type").in(_val.list().add("client").add("admin"))
            .and("email").notEqual(null)
    ).all()
```

## Where 비교

`_db.where`는 [DBFormWhere](/docs/library/objects/DBFormWhere) 객체를 제공하며, 다음 비교 연산을 지원합니다:

숫자 및 텍스트 연산자를 사용한 비교:

-  `equal(...)` 또는 `equals(...)` - 동등 여부를 확인합니다. `=`입니다.
-  `notEqual(...)` 또는 `notEquals(...)` - 전달된 값과 다른지 확인합니다. `<>`입니다.
-  `greaterThan(...)` - 전달된 값보다 큰지 확인합니다. `>`입니다.
-  `lessThan(...)` - 전달된 값보다 작은지 확인합니다. `<`입니다.
-  `greaterOrEqualsThan(...)` - 전달된 값보다 크거나 같은지 확인합니다. `>=`입니다.
-  `lessOrEqualsThan(...)` - 전달된 값보다 작거나 같은지 확인합니다. `<=`입니다.

`LIKE` 연산자를 사용한 텍스트 조건:

-  `startsWith('text')` - 지정된 접두사로 시작하는지 확인합니다. `LIKE '...%'`입니다.
-  `endsWith('text')` - 지정된 접미사로 끝나는지 확인합니다. `LIKE '%...'`입니다.
-  `contains('text')` - 용어를 포함하는지 확인합니다. `LIKE '%...%'`입니다.

`IN` 연산자를 사용한 목록 조건:

-  `in(_val.list()...)` - 목록의 어떤 값과 같은지 확인합니다. `IN (...)` 조건입니다.
-  `notIn(_val.list()...)` - 목록의 어떤 값과도 같지 않은지 확인합니다. `NOT IN (...)` 조건입니다.

## 실제 조회 예제

`DB Form`은 `_db.form('form')` 리소스로 접근할 수 있으며, 한 번 호출하면 사용 가능한 메서드와 객체로 구성할 수 있는 기본 쿼리를 얻게 됩니다.

### 다대일과 중복 제거 결과

```javascript
const query = _db.form('people')
    .where(
        _db.where('name').startsWith('jail')
        .and(
             _db.where('email').contains('jai')
             .or('email').endsWith('com')
         )
    )
    .link('job', _db.where('code').equal('manager'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'people_user_id',  
            _db.where('mail').startsWith('jai')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('people')
            )
        )
    )
    .get("people.name", "people_name")
    .get("people.active", "people_active")
    .get("people.uid", "people_uid")
    .debug(true)
    .distinct(true)

const results = query.all();
```

위 예제에서는 `people` 테이블을 `job`과 `netuno_user`라는 두 개의 다른 테이블과 관계지어 조회합니다. `job`은 `link` 메서드로, `netuno_user`는 `join`으로 관계지어집니다. `link`가 `join`보다 훨씬 단순하다는 것을 알 수 있는데, 이는 `link`가 관계를 매핑하기 위해 Netuno `Form`의 관계를 재사용하는 반면 `join`은 메서드에 제공된 정보만 사용하기 때문입니다. 또한 다음과 같은 다른 메서드와 객체도 사용된 것을 확인할 수 있습니다:

- `where` : 테이블에 대한 조건을 구성하기 위해 제공되는 객체입니다.
- `link` : Netuno `Form`의 기준을 사용하여 기본 테이블을 다른 테이블과 관계짓는 메서드입니다.
- `join` : 테이블 간 관계 객체를 받는 메서드입니다.
- `get` : 조회에서 반환될 필드를 정의하는 메서드입니다.
- `manyToOne` : 테이블 간 관계 유형을 정의하는 객체로, 이 경우 `Many To One` 유형의 관계입니다.
- `debug` : 구성된 쿼리가 콘솔에 출력될지 결정하는 메서드입니다.
- `distinct` : 쿼리에 `DISTINCT` 명령이 적용될지 결정하는 메서드입니다.
- `all` : 쿼리를 실행하고 결과를 목록 형태로 반환하는 메서드입니다.

> `link` 메서드는 테이블이 이미 Netuno `Form`을 통해 관계를 가지고 있을 때만 사용해야 합니다.

### 관계 및 정렬을 사용한 첫 번째 레코드

```javascript
const query = _db.form('people')
    .where(
        _db.where('name').startsWith('jail')
        .and('email').in(
            _val.list().add('first@mail.com').add('second@mail.com'))
    )
    .link('job')
    .get("people.name", "people_name")
    .get("people.active", "people_active")
    .get("job.code", "job_code")
    .order('people.age', 'desc')
    .debug(true)

const firstResult = query.first();
```
위 예제 끝에서 `first()` 메서드를 호출합니다. 이 메서드는 쿼리 실행에서 찾은 첫 번째 항목을 반환하며, 아무것도 찾지 못하면 `null`을 반환합니다.

### 페이지네이션

```javascript
const query = _db.form('people')
    .link(
        'job', 
        _db.link('task')
    )
    .get("people.name", "people_name")
    .get("people.active", "people_active")
    .get("job.code", "job_code")
    .group("people.id")
    .debug(true)

const page = query.page(_db.pagination(1, 10));
```

> Pagination 객체의 페이지 번호는 1부터 시작하므로, 위 예제는 `offset = 0` 및 `limit = 10`과 동일합니다.

위 예제 끝에서 페이지네이션 설정을 가진 `pagination` 객체를 매개변수로 전달하여 `page()` 메서드를 호출합니다. 이는 동등한 속성을 가진 페이지 객체를 반환합니다. 예:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"job_code": "trainee",
			"people_active": true,
			"people_name": "Junior Freitas"
		},
		{
			"job_code": "manager",
			"people_active": true,
			"people_name": "Caio Andrade"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## 레코드 삽입

데이터베이스에 데이터를 삽입하려면 `insert` 메서드를 사용합니다. 예:

```javascript
const dbPeopleInserted = _db.form("people")
    .set("name", "Caio Andrade")
    .set("email", "caio@mail.com")
    .insert();
```

`insert` 결과로 데이터베이스에 삽입된 레코드의 id를 얻을 수 있습니다.

따라서 `dbPeopleInserted`에서 삽입된 레코드의 `id`를 다음과 같이 얻습니다:

```javascript
_log.info("People ID Inserted: "+ dbPeopleInserted.getInt('id'))
```

## 레코드 편집

DB Form 객체를 통해 조회의 레코드를 쉽고 직관적으로 업데이트할 수 있습니다.

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('trainee')
    )
    .set("name", "new name")
    .set("email", "mynewemail@mail.com")
    .update();
```

> `중요`. `update()` 메서드는 조회의 모든 항목을 업데이트하므로 사용 시 주의하세요.

> 또한 `order()` 및 `limit()`과 같은 다른 메서드를 조합하여 쿼리를 개선할 수 있습니다.

## 레코드 삭제

DB Form은 조회에서 반환된 레코드를 간단하게 삭제할 수도 있습니다.

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('trainee')
    )
    .delete();
```

> `중요`. `delete()` 메서드는 조회의 모든 항목을 삭제하므로 사용 시 주의하세요.

> 다른 메서드와 마찬가지로 `order()` 및 `limit()`과 같은 다른 메서드를 조합하여 결과를 개선할 수 있습니다.