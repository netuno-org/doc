---
id: db-form-operations
title: Form とデータベース操作
sidebar_label: DB Form
---

## 開始前に

進める前に、SQL と「一対多」「多対一」などのテーブル間の関係についての基礎知識があることを確認してください。

また、DB Form を最大限に活用するには、Netuno の `Forms` とその構成に関する事前知識が必要です。

## はじめに

ソフトウェア開発では、データベースから情報を取得する必要がよくありますが、生の SQL を使ってそれを行うと、作業が大げさでストレスがたまるものになります。Query は、SQL クエリの構築を直感的でストレスのない体験に変えます。これにより、生の SQL の複雑さを抽象化する扱いやすいメソッドを使って強力なクエリを作成でき、思考の流れに沿ったクエリ開発のアプローチを実現できます。

## 仕組み

DB Form の核心は、オブジェクトとメソッドを使って SQL コマンドを組み立てられることです。SQL コマンドを直接書く代わりに、DB Form ではオブジェクト指向の仕組みを使ってクエリと操作をプログラム的に定義できます。

各クエリまたはデータベース操作はオブジェクトとして表されます。

選択、フィルタリング、グループ化など、SQL のさまざまな部分をカプセル化するクエリクラスのインスタンスを作成します。また、レコードの削除、挿入、更新の操作も実行します。

## 初期化

すべては DB Form の初期化から始まります。初期化では、使用する基本またはメインのフォーム名を指定する必要があります。つまり、Netuno のフォームは常にデータベースのテーブルを表すため、これは基本テーブルまたはメインテーブルを指定することと同じです。

この例では、フォーム/テーブル `people` から DB Form を初期化します。

```javascript
const dbFormPeople = _db.form("people")
```

DB Form を初期化すると、クエリや操作を実行できます。

## 単純なクエリ

DB Form は、データを取得するための非常に一般的な 2 つのメソッドを提供します。ページネーションと重複排除結果に加えて、次のとおりです。

- `all` - すべてのレコードをリストとして返します。
- `first` - 最初のレコードだけを取得します。

次の例を見てください。

すべての人物を取得するには:

```javascript
const dbPeopleList = _db.form("people")
    .all()
```

1 人の人物だけを取得するには:

```javascript
const dbPeople = _db.form("people")
    .first()
```

## フィルタと条件

`where` を使うと、特定の条件を満たすデータをフィルタできます。

いくつかの例を見てください。

```js
const dbPeople = _db.form("people")
    .where(_db.where("people_user_id").equals(_user.id))
    .first()
```

```js
const dbPeopleList = _db.form("people")
    .where(
        _db.where("type").in(_val.list().add("クライアント").add("管理者"))
            .and("email").notEqual(null)
    ).all()
```

## Where 比較

`_db.where` は [DBFormWhere](/docs/library/objects/DBFormWhere) オブジェクトを提供し、次の比較操作をサポートします。

数値およびテキスト用の演算子による比較:

-  `equal(...)` または `equals(...)` - 等しいかを確認します。`=` に相当します。
-  `notEqual(...)` または `notEquals(...)` - 渡された値と異なるかを確認します。`<>` に相当します。
-  `greaterThan(...)` - 渡された値より大きいかを確認します。`>` に相当します。
-  `lessThan(...)` - 渡された値より小さいかを確認します。`<` に相当します。
-  `greaterOrEqualsThan(...)` - 渡された値以上かを確認します。`>=` に相当します。
-  `lessOrEqualsThan(...)` - 渡された値以下かを確認します。`<=` に相当します。

`LIKE` 演算子を使ったテキスト条件:

-  `startsWith('text')` - 指定した接頭辞で始まるかを確認します。`LIKE '...%'` に相当します。
-  `endsWith('text')` - 指定した接尾辞で終わるかを確認します。`LIKE '%...'` に相当します。
-  `contains('text')` - 指定した語句を含むかを確認します。`LIKE '%...%'` に相当します。

`IN` 演算子を使ったリスト条件:

-  `in(_val.list()...)` - リスト内のいずれかの値と等しいかを確認します。`IN (...)` 条件に相当します。
-  `notIn(_val.list()...)` - リスト内のどの値とも等しくないかを確認します。`NOT IN (...)` 条件に相当します。

## 実践的なクエリ例

`DB Form` は `_db.form('form')` リソースからアクセスできます。呼び出すと、利用可能なメソッドとオブジェクトを使って設定できる基本クエリが手に入ります。

### 多対一と重複排除結果

```javascript
const query = _db.form('people')
    .where(
        _db.where('name').startsWith('佐藤')
        .and(
             _db.where('email').contains('taro')
             .or('email').endsWith('com')
         )
    )
    .link('job', _db.where('code').equal('マネージャー'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'people_user_id',  
            _db.where('mail').startsWith('taro')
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

上の例では、`people` テーブルに対して、さらに 2 つのテーブル `job` と `netuno_user` を関連付けるクエリを実行しています。`job` は `link` メソッドで、`netuno_user` は `join` で関連付けています。`link` は `join` よりはるかに簡潔であることがわかります。これは、`link` が Netuno の `Form` の関係を再利用して関連をマッピングするのに対し、`join` はメソッドで指定した情報だけを使うためです。また、使用されているその他のメソッドとオブジェクトも確認できます。

- `where` : テーブルの条件を組み立てるために提供されるオブジェクト。
- `link` : Netuno の `Form` の条件を使って、メインテーブルを別のテーブルと関連付けるメソッド。
- `join` : テーブル間の関係オブジェクトを受け取るメソッド。
- `get` : クエリで返すフィールドを定義するメソッド。
- `manyToOne` : テーブル間の関係の種類を定義するオブジェクト。この場合は `Many To One` 型の関係です。
- `debug` : 構築されたクエリをコンソールに出力するかどうかを決定するメソッド。
- `distinct` : `DISTINCT` コマンドをクエリに適用するかどうかを決定するメソッド。
- `all` : クエリを実行し、結果をリストとして返すメソッド。

> `link` メソッドは、テーブルがすでに Netuno の `Form` による関係を持っている場合にのみ使用してください。

### 関連付けと並び替えを伴う最初のレコード

```javascript
const query = _db.form('people')
    .where(
        _db.where('name').startsWith('佐藤')
        .and('email').in(
            _val.list().add('taro@mail.com').add('hanako@mail.com'))
    )
    .link('job')
    .get("people.name", "people_name")
    .get("people.active", "people_active")
    .get("job.code", "job_code")
    .order('people.age', 'desc')
    .debug(true)

const firstResult = query.first();
```

上の例の最後で `first()` メソッドを呼び出しています。これはクエリの実行で見つかった最初の出現を返し、見つからない場合は `null` を返します。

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

> Pagination オブジェクトのページ番号は 1 から始まるため、上の例は `offset = 0` と `limit = 10` に相当します。  

上の例の最後で、ページネーションの設定を持つ `pagination` オブジェクトをパラメータとして `page()` メソッドを呼び出しています。これは、同等の属性を持つページオブジェクトを返します。例:

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"job_code": "研修生",
			"people_active": true,
			"people_name": "鈴木 花子"
		},
		{
			"job_code": "マネージャー",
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

データベースにデータを挿入するには、`insert` メソッドを使用します。例:

```javascript
const dbPeopleInserted = _db.form("people")
    .set("name", "佐藤 太郎")
    .set("email", "taro@mail.com")
    .insert();
```

`insert` の結果から、データベースに挿入されたレコードの id を取得できます。

したがって、`dbPeopleInserted` から挿入されたレコードの `id` は次のように取得できます。

```javascript
_log.info("挿入された人物 ID: "+ dbPeopleInserted.getInt('id'))
```

## レコードの編集

DB Form オブジェクトを通じて、クエリのレコードを簡単かつ直感的に更新できます。

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('研修生')
    )
    .set("name", "新しい名前")
    .set("email", "newemail@mail.com")
    .update();
```

> `重要`。`update()` メソッドはクエリのすべての出現を更新するため、使用する際は注意してください。

> さらに、`order()` や `limit()` などの他のメソッドを組み合わせて、クエリを改善できます。

## レコードの削除

DB Form では、クエリで返されたレコードを簡単に削除することもできます。

```javascript
_db.form('people')
    .link(
        'job',
        _db.where('code').equal('研修生')
    )
    .delete();
```

> `重要`。`delete()` メソッドはクエリのすべての出現を削除するため、使用する際は注意してください。

> 他のメソッドと同様に、`order()` や `limit()` などを組み合わせて結果を改善できます。