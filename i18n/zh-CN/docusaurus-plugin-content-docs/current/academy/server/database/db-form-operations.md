---
id: db-form-operations
title: Form 与数据库操作
sidebar_label: DB Form
---

## 开始之前

在继续之前，请确保您了解 SQL 以及表之间的关系，例如“一对多”和“多对一”。

此外，还需要预先了解 Netuno 的 `Forms` 及其组织方式，才能充分利用 DB Form。

## 简介

在软件开发中，我们经常需要从数据库中获取信息，而使用纯 SQL 来完成这些操作会让事情变得庞大且令人压力倍增。Query 将构建 SQL 查询的过程转变为直观且无压力的体验。借助它，您可以使用友好的方法创建强大的查询，这些方法抽象了原始 SQL 的复杂性，并提供一种符合您思维方式的查询开发方法。

## 工作原理

DB Form 的核心能力是使用对象和方法来组织 SQL 命令。DB Form 允许您使用面向对象机制以编程方式定义查询和操作，而不必直接编写 SQL 命令。

每个查询或数据库操作都表示为一个对象。

您创建查询类的实例，这些实例封装了 SQL 的不同部分，例如选择、过滤、分组等。还可以执行删除、插入和更新记录的操作。

## 初始化

一切都从初始化 DB Form 开始，它需要知道将要使用的基准表单或主表单的名称；也就是说，Netuno 中的表单始终表示数据库表，因此这等同于指定基准表或主表。

在此示例中，我们从表单/表 `人员` 初始化 DB Form：

```javascript
const dbForm人员 = _db.form("人员")
```

DB Form 初始化后，我们就可以执行查询或操作。

## 简单查询

DB Form 提供了两个非常常用的数据获取方法，此外还支持分页和去重结果，它们是：

- `all` - 所有记录组成的列表。
- `first` - 仅获取第一条记录。

请参见以下示例。

获取所有人员：

```javascript
const db人员列表 = _db.form("人员")
    .all()
```

仅获取一名人员：

```javascript
const db人员 = _db.form("人员")
    .first()
```

## 过滤与条件

通过 where，我们可以过滤满足特定条件的数据。

查看一些示例：

```js
const db人员 = _db.form("人员")
    .where(_db.where("人员_user_id").equals(_user.id))
    .first()
```

```js
const db人员列表 = _db.form("人员")
    .where(
        _db.where("类型").in(_val.list().add("客户").add("管理员"))
            .and("邮箱").notEqual(null)
    ).all()
```

## Where 比较

`_db.where` 提供 [DBFormWhere](/docs/library/objects/DBFormWhere) 对象，该对象支持以下比较操作：

使用数值和文本运算符进行比较：

-  `equal(...)` 或 `equals(...)` - 检查相等，即 `=`。
-  `notEqual(...)` 或 `notEquals(...)` - 是否与传入的值不同，即 `<>`。
-  `greaterThan(...)` - 是否大于传入的值，即 `>`。
-  `lessThan(...)` - 是否小于传入的值，即 `<`。
-  `greaterOrEqualsThan(...)` - 是否大于或等于传入的值，即 `>=`。
-  `lessOrEqualsThan(...)` - 是否小于或等于传入的值，即 `<=`。

使用 `LIKE` 运算符的文本条件：

-  `startsWith('text')` - 是否以指定前缀开头，即 `LIKE '...%'`。
-  `endsWith('text')` - 是否以指定后缀结尾，即 `LIKE '%...'`。
-  `contains('text')` - 是否包含该词，即 `LIKE '%...%'`。

使用 `IN` 运算符的列表条件：

-  `in(_val.list()...)` - 是否等于列表中的某个值，即 `IN (...)` 条件。
-  `notIn(_val.list()...)` - 是否不等于列表中的任何值，即 `NOT IN (...)` 条件。

## 查询实践示例

`DB Form` 可通过 `_db.form('form')` 资源访问；一旦调用，您就获得了基础查询，可以使用其中可用的方法和对象对其进行配置。

### 多对一与去重结果

```javascript
const 查询 = _db.form('人员')
    .where(
        _db.where('姓名').startsWith('张')
        .and(
             _db.where('邮箱').contains('zhang')
             .or('邮箱').endsWith('com')
         )
    )
    .link('职位', _db.where('代码').equal('经理'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            '人员_user_id',  
            _db.where('mail').startsWith('zhang')
        ).join(
            _db.manyToOne(
                'netuno_group',
                '组_id',
                _db.where('代码').equal('人员')
            )
        )
    )
    .get("人员.姓名", "人员_姓名")
    .get("人员.启用", "人员_启用")
    .get("人员.uid", "人员_uid")
    .debug(true)
    .distinct(true)

const 结果列表 = 查询.all();
```

在上面的示例中，我们查询 `人员` 表，并将其与另外两个表 `职位` 和 `netuno_user` 关联，其中 `职位` 通过 `link` 方法关联，`netuno_user` 通过 `join` 关联。可以看出，`link` 比 `join` 简化得多，这是因为 `link` 复用 Netuno 的 `Form` 关系来映射关联，而 `join` 仅使用该方法中提供的信息。还可以看到使用的其他方法和对象，例如：

- `where`：用于为表构建条件的对象。
- `link`：使用 Netuno `Form` 的条件将主表与另一张表关联的方法。
- `join`：接收表关系对象的方法。
- `get`：定义查询将返回哪些字段的方法。
- `manyToOne`：定义表之间关系类型的对象，在本例中为 `多对一` 关系。
- `debug`：确定是否将构建的查询打印到控制台的方法。
- `distinct`：确定是否对查询应用 `DISTINCT` 命令的方法。
- `all`：执行查询并以列表形式返回结果的方法。

> `link` 方法仅应在表已经通过 Netuno 的 `Form` 建立关系时使用。

### 带关联和排序的首条记录

```javascript
const 查询 = _db.form('人员')
    .where(
        _db.where('姓名').startsWith('张')
        .and('邮箱').in(
            _val.list().add('zhangwei@mail.com').add('lina@mail.com'))
    )
    .link('职位')
    .get("人员.姓名", "人员_姓名")
    .get("人员.启用", "人员_启用")
    .get("职位.代码", "职位_代码")
    .order('人员.年龄', 'desc')
    .debug(true)

const 首个结果 = 查询.first();
```
在上面的示例末尾，我们调用 `first()` 方法；它返回执行查询时找到的第一条记录，如果没有找到任何记录，则返回 `null`。

### 分页

```javascript
const 查询 = _db.form('人员')
    .link(
        '职位', 
        _db.link('任务')
    )
    .get("人员.姓名", "人员_姓名")
    .get("人员.启用", "人员_启用")
    .get("职位.代码", "职位_代码")
    .group("人员.id")
    .debug(true)

const 分页结果 = 查询.page(_db.pagination(1, 10));
```

> Pagination 对象中的页码从 1 开始，因此上面的示例等价于：`offset = 0` 和 `limit = 10`。  

在上面的示例末尾，我们调用 `page()` 方法，并将包含分页首选项的 `pagination` 对象作为参数传入。它将返回一个包含对应属性的页面对象，例如：

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"职位_代码": "实习生",
			"人员_启用": true,
			"人员_姓名": "李娜"
		},
		{
			"职位_代码": "经理",
			"人员_启用": true,
			"人员_姓名": "张伟"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## 插入记录

要向数据库中插入数据，我们使用 `insert` 方法，例如：

```javascript
const db人员已插入 = _db.form("人员")
    .set("姓名", "张伟")
    .set("邮箱", "zhangwei@mail.com")
    .insert();
```

通过 `insert` 的结果，我们可以获取已插入数据库中的记录的 id。

因此，在 `db人员已插入` 中可按如下方式获取已插入记录的 `id`：

```javascript
_log.info("已插入人员 ID: "+ db人员已插入.getInt('id'))
```

## 编辑记录

通过 DB Form 对象，您可以轻松直观地更新查询记录。

```javascript
_db.form('人员')
    .link(
        '职位',
        _db.where('代码').equal('实习生')
    )
    .set("姓名", "新姓名")
    .set("邮箱", "newemail@mail.com")
    .update();
```

> `重要`。`update()` 方法会更新查询中的所有记录，因此使用时请注意。

> 此外，您还可以结合使用 `order()` 和 `limit()` 等其他方法来改进查询。

## 删除记录

DB Form 还允许您以简单的方式删除查询返回的记录。

```javascript
_db.form('人员')
    .link(
        '职位',
        _db.where('代码').equal('实习生')
    )
    .delete();
```

> `重要`。`delete()` 方法会删除查询中的所有记录，因此使用时请注意。

> 与其他方法一样，也可以结合使用 `order()` 和 `limit()` 等其他方法来改进结果。