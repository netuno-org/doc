---
id: db-form-operations
title: フォームとデータベース操作
sidebar_label: DBフォーム
---

## 始める前に

進める前に、SQLやテーブル間のリレーション（「一対多」「多対一」など）の知識があることを確認してください。

また、Netunoの`Forms`とその構成について事前に理解している必要があります。そうすることでDB Formを最大限に活用できます。

## はじめに

ソフトウェア開発では、データベースから情報を取得する必要がよくありますが、生のSQLで行うと大規模でストレスの多い作業になります。QueryはSQLクエリの構築を直感的でストレスのない体験に変えます。これにより、SQLの複雑さを抽象化した使いやすいメソッドを使って強力なクエリを作成でき、思考の流れに沿ったクエリ開発アプローチを提供します。

## 仕組み

DB Formの中心には、オブジェクトとメソッドを使ってSQLコマンドを構造化する機能があります。SQLコマンドを直接書く代わりに、DB Formではオブジェクト指向の仕組みを使ってクエリや操作をプログラム的に定義できます。

各クエリまたはデータベース操作はオブジェクトとして表されます。

選択、フィルタリング、グループ化などSQLのさまざまな部分をカプセル化するクエリクラスのインスタンスを作成します。また、レコードの削除、挿入、更新も実行できます。

## 初期化

すべてはDB Formの初期化から始まります。使用するベースまたはメインフォーム名を指定する必要があります。つまり、Netunoのフォームは常にデータベースのテーブルを表すため、ベーステーブルまたはメインテーブルを指定するのと同じです。

この例では、フォーム/テーブル`people`からDB Formを初期化します:

```javascript
const dbFormPeople = _db.form("people")
```

DB Formを初期化すると、クエリや操作を実行できます。

## 単純なクエリ

DB Formはデータ取得のための非常に一般的な2つのメソッドを提供します。ページネーションと重複排除に加えて、次のとおりです:

- `all` - すべてのレコードをリストとして取得します。
- `first` - 最初のレコードのみを取得します。

次の例を参照してください。

すべての人物を取得する:

```javascript
const dbPeoples = _db.form("people")
    .all()
```

1人の人物のみを取得する:

```javascript
const dbPeople = _db.form("people")
    .first()
```

## フィルタと条件

whereを使うと、特定の条件を満たすデータをフィルタできます。

例:

```js
const dbPeople = _db.form("people")
    .where(_db.where("people_user_id").equals(_user.id))
    .first()
```

```js
const dbPeoples = _db.form("people")
    .where(
        _db.where("type").in(_val.list().add("クライアント").add("管理者"))
            .and("email").notEqual(null)
    ).all()
```

## Whereの比較

`_db.where`は[DBFormWhere](/docs/library/objects/DBFormWhere)オブジェクトを提供し、次の比較操作をサポートします:

数値およびテキスト演算子による比較:

- `equal(...)` または `equals(...)` - 等価性を確認します。`=`です。
- `notEqual(...)` または `notEquals(...)` - 渡された値と異なる場合。`<>`です。
- `greaterThan(...)` - 渡された値より大きい場合。`>`です。
- `lessThan(...)` - 渡された値より小さい場合。`<`です。
- `greaterOrEqualsThan(...)` - 渡された値以上の場合。`>=`です。
- `lessOrEqualsThan(...)` - 渡された値以下の場合。`<=`です。

`LIKE`演算子によるテキスト条件:

- `startsWith('text')` - 指定された接頭辞で始まる場合。`LIKE '...%'`です。
- `endsWith('text')` - 指定された接尾辞で終わる場合。`LIKE '%...'`です。
- `contains('text')` - 用語を含む場合。`LIKE '%...%'`です。

`IN`演算子によるリスト条件:

- `in(_val.list()...)` - リスト内のいずれかの値と等しい場合。`IN (...)`条件です。
- `notIn(_val.list()...)` - リスト内のどの値とも等しくない場合。`NOT IN (...)`条件です。

## 実践的なクエリ例

`DB Form`はリソース`_db.form('form')`からアクセスできます。呼び出すと、利用可能なメソッドとオブジェクトで設定できるベースクエリが手元に得られます。

### 多対一と重複排除された結果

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

上記の例では、`people`テーブルを`job`と`netuno_user`の2つのテーブルと関連付けてクエリしています。`job`は`link`メソッドで、`netuno_user`は`join`で関連付けられています。`link`は`join`よりはるかに簡潔であることがわかります。これは、`link`がNetunoの`Form`のリレーションを再利用して関係をマッピングするのに対し、`join`はメソッドで提供された情報のみを使用するためです。また、使用されている他のメソッドとオブジェクトも確認できます:

- `where` : テーブルの条件を組み立てるために提供されるオブジェクト。
- `link` : Netunoの`Form`の基準を使用して、メインテーブルを別のテーブルと関連付けるメソッド。
- `join` : テーブル間のリレーションオブジェクトを受け取るメソッド。
- `get` : クエリで返されるフィールドを定義するメソッド。
- `manyToOne` : テーブル間のリレーションタイプを定義するオブジェクト。この場合は`Many To One`タイプのリレーションです。
- `debug` : 構築されたクエリをコンソールに出力するかどうかを指定するメソッド。
- `distinct` : `DISTINCT`コマンドをクエリに適用するかどうかを指定するメソッド。
- `all` : クエリを実行し、結果をリストとして返すメソッド。

> `link`メソッドは、テーブルがすでにNetunoの`Form`を通じてリレーションを持っている場合にのみ使用してください。

### リレーションと並び替えを伴う最初のレコード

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

上記の例の最後で`first()`メソッドを呼び出しています。これはクエリ実行で見つかった最初のレコードを返し、見つからない場合は`null`を返します。

### ページネーション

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

> Paginationオブジェクトのページ番号は1から始まるため、上記の例は`offset = 0`および`limit = 10`に相当します。

上記の例の最後で、ページネーション設定を持つ`pagination`オブジェクトをパラメータとして`page()`メソッドを呼び出しています。これは同等の属性を持つページオブジェクトを返します。例:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"job_code": "trainee",
			"people_active": true,
			"people_name": "鈴木 花子"
		},
		{
			"job_code": "manager",
			"people_active": true,
			"people_name": "佐藤 太郎"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## レコードの挿入

データベースにデータを挿入するには`insert`メソッドを使用します。例:

```javascript
const dbPeopleInserted = _db.form("people")
    .set("name", "佐藤 太郎")
    .set("email", "taro@mail.com")
    .insert();
```

`insert`の結果から、データベースに挿入されたレコードのidを取得できます。

したがって、`dbPeopleInserted`から挿入されたレコードの`id`を次のように取得できます:

```javascript
_log.info("挿入された人物ID: "+ dbPeopleInserted.getInt('id'))
```

## レコードの編集

DB Formオブジェクトを通じて、クエリのレコードを簡単かつ直感的に更新できます。

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('trainee')
    )
    .set("name", "新しい名前")
    .set("email", "new@mail.com")
    .update();
```

> `重要`。`update()`メソッドはクエリのすべての該当レコードを更新するため、使用時は注意してください。

> さらに、`order()`や`limit()`などの他のメソッドを組み合わせてクエリを改善できます。

## レコードの削除

DB Formでは、クエリで返されたレコードを簡単に削除できます。

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('trainee')
    )
    .delete();
```

> `重要`。`delete()`メソッドはクエリのすべての該当レコードを削除するため、使用時は注意してください。

> 他のメソッドと同様に、`order()`や`limit()`などを組み合わせて結果を改善できます。