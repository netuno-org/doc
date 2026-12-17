---
id: db-form-operations
title: 表单与数据库操作
sidebar_label: DB Form
---

## 开始之前

在继续之前，请确保你具备 SQL 知识，以及表之间的关系概念，例如“一对多”和“多对一”。

此外，还需要预先了解 Netuno 的 `Forms` 及其组织方式，才能充分利用 DB Form。

## 简介

在软件开发中，我们经常需要从数据库获取信息，而使用纯 SQL 来完成这些工作会显得庞大且令人疲惫。Query 将 SQL 查询构建转变为一种直观且无压力的体验。借助它，你可以使用友好的方法创建强大的查询；这些方法抽象了原始 SQL 的复杂性，提供了一种与你的思维流程一致的查询开发方式。

## 工作原理

DB Form 的核心在于使用对象和方法来组织 SQL 命令的能力。DB Form 允许你使用面向对象机制以编程方式定义查询和操作，而不是直接编写 SQL 命令。

每个查询或数据库操作都表示为一个对象。

你可以创建查询类的实例，这些实例封装了 SQL 的不同部分，例如选择、过滤、分组等；还可以执行删除、插入和更新记录的操作。

## 初始化

一切从初始化 DB Form 开始；它需要知道将使用的基础或主表单名称。也就是说，Netuno 中的表单始终表示数据库中的表，因此这等同于说明哪个是基础表或主表。

在此示例中，我们从表单/表 `人员` 初始化 DB Form：

```javascript
const db人员表单 = _db.form("人员")
```

初始化 DB Form 后，我们就可以执行查询或操作。

## 简单查询

DB Form 提供了两个非常常用的数据获取方法，此外还支持分页和去重结果，它们是：

- `all` - 以列表形式返回所有记录。
- `first` - 仅获取第一条记录。

请看以下示例。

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

使用 where 可以过滤满足特定条件的数据。

请看以下示例：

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

`_db.where` 提供 [DBFormWhere](/docs/library/objects/DBFormWhere) 对象，它支持以下比较操作：

使用数值和文本运算符的比较：

-  `equal(...)` 或 `equals(...)` - 检查相等，即 `=`。
-  `notEqual(...)` 或 `notEquals(...)` - 是否不等于传入的值，即 `<>`。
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

`DB Form` 可通过 `_db.form('form')` 资源访问；一旦调用，你就获得了基础查询，可以使用其中可用的方法和对象进行配置。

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
                'group_id',
                _db.where('code').equal('people')
            )
        )
    )
    .get("人员.姓名", "人员_姓名")
    .get("人员.激活", "人员_激活")
    .get("人员.uid", "人员_uid")
    .debug(true)
    .distinct(true)

const 结果 = 查询.all();
```

在上面的示例中，我们查询 `人员` 表，并关联另外两个表：`职位` 和 `netuno_user`，其中 `职位` 通过 `link` 方法关联，`netuno_user` 通过 `join` 关联。可以看到 `link` 比 `join` 简化得多，这是因为 `link` 复用 Netuno 表单的关系映射，而 `join` 仅使用方法中提供的信息。还可以看到其他使用的方法和对象：

- `where`：用于为表构建条件的对象。
- `link`：使用 Netuno 表单条件将主表与另一表关联的方法。
- `join`：接收表关系对象的方法。
- `get`：定义查询返回哪些字段的方法。
- `manyToOne`：定义表之间关系类型的对象，此处为 `Many To One` 关系。
- `debug`：决定是否将构建的查询打印到控制台的方法。
- `distinct`：决定是否对查询应用 `DISTINCT` 命令的方法。
- `all`：执行查询并以列表形式返回结果的方法。

> 仅当表已经通过 Netuno 表单建立了关系时，才应使用 `link` 方法。

### 带关联与排序的第一条记录

```javascript
const 查询 = _db.form('人员')
    .where(
        _db.where('姓名').startsWith('张')
        .and('邮箱').in(
            _val.list().add('first@mail.com').add('second@mail.com'))
    )
    .link('职位')
    .get("人员.姓名", "人员_姓名")
    .get("人员.激活", "人员_激活")
    .get("职位.代码", "职位_代码")
    .order('人员.年龄', 'desc')
    .debug(true)

const 第一条结果 = 查询.first();
```
在上面的示例末尾，我们调用 `first()` 方法，它返回查询执行中找到的第一条记录；如果未找到任何记录，则返回 `null`。

### 分页

```javascript
const 查询 = _db.form('人员')
    .link(
        '职位', 
        _db.link('任务')
    )
    .get("人员.姓名", "人员_姓名")
    .get("人员.激活", "人员_激活")
    .get("职位.代码", "职位_代码")
    .group("人员.id")
    .debug(true)

const 页面 = 查询.page(_db.pagination(1, 10));
```

> `Pagination` 对象中的页码从 1 开始，因此上面的示例等价于：`offset = 0` 和 `limit = 10`。

在上面的示例末尾，我们调用 `page()` 方法，并传入包含分页设置的 `pagination` 对象。它将返回一个包含对应属性的页面对象，例如：

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"职位_代码": "实习生",
			"人员_激活": true,
			"人员_姓名": "李娜"
		},
		{
			"职位_代码": "经理",
			"人员_激活": true,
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

要向数据库插入数据，我们使用 `insert` 方法，例如：

```javascript
const db已插入人员 = _db.form("人员")
    .set("姓名", "张伟")
    .set("邮箱", "zhangwei@mail.com")
    .insert();
```

通过 `insert` 的结果，我们可以获取插入到数据库中的记录 ID。

因此，在 `db已插入人员` 中可按如下方式获取已插入记录的 `id`：

```javascript
_log.info("已插入人员 ID: "+ db已插入人员.getInt('id'))
```

## 编辑记录

通过 DB Form 对象，你可以轻松直观地更新查询中的记录。

```javascript
_db.form('人员')
    .link(
        '职位',
        _db.where('代码').equal('实习生')
    )
    .set("姓名", "新名称")
    .set("邮箱", "mynewemail@mail.com")
    .update();
```

> `重要`。`update()` 方法会更新查询中的所有匹配记录，因此使用时请注意。

> 此外，你还可以组合使用 `order()` 和 `limit()` 等其他方法来优化查询。

## 删除记录

DB Form 还允许你以简单的方式删除查询返回的记录。

```javascript
_db.form('人员')
    .link(
        '职位',
        _db.where('代码').equal('实习生')
    )
    .delete();
```

> `重要`。`delete()` 方法会删除查询中的所有匹配记录，因此使用时请注意。

> 与其他操作一样，也可以组合使用 `order()` 和 `limit()` 等其他方法来改善结果。