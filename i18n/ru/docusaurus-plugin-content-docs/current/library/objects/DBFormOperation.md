---
id: DBFormOperation
title: DBFormOperation
sidebar_label: DBFormOperation
---

Definição da configuração do objeto Operation para operações em base de dados.

---

## all

---

#### <span style={{color: '#008000'}}>all</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[Values](/docs/library/objects/Values)&gt;</span>
##### Description

Returns all records resulting from query execution, if none, returns an empty list.

##### Return

( _java.util.List_ )

List of records.

---

## count

---

#### <span style={{color: '#008000'}}>count</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>long</span>
##### Description

Returns the number of records matching the query conditions.

##### Return

( _long_ )

Number of records.

---

## debug

---

#### <span style={{color: '#008000'}}>debug</span>(<span style={{color: '#FF8000'}}>enabled</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Enables or disables the debug of the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **enabled** | _boolean_ | Whether the debug should be active or not. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## delete

---

#### <span style={{color: '#008000'}}>delete</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Return

( _[Values](/docs/library/objects/Values)_ )


---

#### <span style={{color: '#008000'}}>delete</span>(<span style={{color: '#FF8000'}}>forms</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **forms** | _string[]_ |   |

##### Return

( _[Values](/docs/library/objects/Values)_ )


---

## distinct

---

#### <span style={{color: '#008000'}}>distinct</span>(<span style={{color: '#FF8000'}}>enabled</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines whether the DISTINCT command will be applied to the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **enabled** | _boolean_ | Whether it will be applied or not. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## first

---

#### <span style={{color: '#008000'}}>first</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Returns the first record resulting from the query execution, if none, returns null.

##### Return

( _[Values](/docs/library/objects/Values)_ )

First record of the result.

---

## form

---

#### <span style={{color: '#008000'}}>form</span>(<span style={{color: '#FF8000'}}>suboperation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **suboperation** | _[DBFormOperation](/docs/library/objects/DBFormOperation)_ |   |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

#### <span style={{color: '#008000'}}>form</span>(<span style={{color: '#FF8000'}}>formToLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>, <span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formToLink** | _[DBFormOperation](/docs/library/objects/DBFormOperation)_ |   |
| **alias** | _string_ |   |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## get

---

#### <span style={{color: '#008000'}}>get</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Adds a column to be returned by the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Name of the column to be returned. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>get</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Adds a column to be returned by the query with an alias.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Name of the column to be returned. |
| **alias** | _string_ | Alias of the column in the query result. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## getFieldsToGet

---

#### <span style={{color: '#008000'}}>getFieldsToGet</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>
##### Description

Returns the fields that will be obtained in the query

##### Return

( _java.util.List_ )

The fields that will be obtained in the query

---

## getFieldsToSet

---

#### <span style={{color: '#008000'}}>getFieldsToSet</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>
##### Return

( _java.util.List_ )


---

## getFormName

---

#### <span style={{color: '#008000'}}>getFormName</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the name of the query's main table.

##### Return

( _string_ )

The name of the query's main table.

---

## getGroup

---

#### <span style={{color: '#008000'}}>getGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormGroup](/docs/library/objects/DBFormGroup)</span>
##### Description

Returns the query grouping object.

##### Return

( _[DBFormGroup](/docs/library/objects/DBFormGroup)_ )

The query grouping object.

---

## getJoin

---

#### <span style={{color: '#008000'}}>getJoin</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>
##### Description

Returns the Join objects (related tables) referring to the main table of the query.

##### Return

( _java.util.Map_ )

The Join objects (related tables) referring to the main table of the query.

---

## getLimit

---

#### <span style={{color: '#008000'}}>getLimit</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Return

( _int_ )


---

## getOrder

---

#### <span style={{color: '#008000'}}>getOrder</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOrder](/docs/library/objects/DBFormOrder)</span>
##### Description

Returns the query ordering object.

##### Return

( _[DBFormOrder](/docs/library/objects/DBFormOrder)_ )

The query ordering object.

---

## getPagination

---

#### <span style={{color: '#008000'}}>getPagination</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Returns the pagination configuration object (if any) of the query.

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

The pagination configuration object (if any) of the query.

---

## getSuboperations

---

#### <span style={{color: '#008000'}}>getSuboperations</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;org.netuno.tritao.db.form.suboperation.Suboperation&gt;</span>
##### Return

( _java.util.List_ )


---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Description

Returns the Where object referring to the main table of the query.

##### Return

( _java.util.List_ )

Where object of the query's main table.

---

## group

---

#### <span style={{color: '#008000'}}>group</span>(<span style={{color: '#FF8000'}}>columns</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the grouping (GROUP BY) of the query by one or more columns.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **columns** | _string[]_ | Columns for grouping. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>group</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the grouping (GROUP BY) of the query by a column.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Column for grouping. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## insert

---

#### <span style={{color: '#008000'}}>insert</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Inserts a new record with the values set in the query.

##### Return

( _[Values](/docs/library/objects/Values)_ )

Object with the ID of the inserted record.

---

## insertAndReturn

---

#### <span style={{color: '#008000'}}>insertAndReturn</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Inserts a new record with the values set in the query and returns the inserted record.

##### Return

( _[Values](/docs/library/objects/Values)_ )

The inserted record.

---

## isDebug

---

#### <span style={{color: '#008000'}}>isDebug</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Description

Returns whether debug is active or not in the query.

##### Return

( _boolean_ )

Whether debug is active or not in the query.

---

## isDistinct

---

#### <span style={{color: '#008000'}}>isDistinct</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Description

Returns whether the DISTINCT command will be applied to the query.

##### Return

( _boolean_ )

Whether it will be applied or not.

---

## join

---

#### <span style={{color: '#008000'}}>join</span>(<span style={{color: '#FF8000'}}>relation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines an INNER JOIN relationship with a table.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **relation** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | INNER JOIN type relationship. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## leftJoin

---

#### <span style={{color: '#008000'}}>leftJoin</span>(<span style={{color: '#FF8000'}}>relation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines an LEFT JOIN relationship with a table.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **relation** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | LEFT JOIN type relationship. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## limit

---

#### <span style={{color: '#008000'}}>limit</span>(<span style={{color: '#FF8000'}}>limit</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the maximum number of records returned by the query (maximum of 1000).

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **limit** | _int_ | Maximum number of records to return, values above 1000 are capped at 1000. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## link

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines a form to be related to the main table of the query using the Link criteria.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Form to be related. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines a form to be related to the main table of the query using the Link criteria.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Form to be related. |
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Link object with a subrelation. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines a form to be related to the main table of the query using the Link criteria.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Form to be related. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object with the conditions referring to the form you want to relate. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>, <span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines a form to be related to the main table of the query using the Link criteria.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Form to be related. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object with the conditions referring to the form you want to relate. |
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Link object with a subrelation. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines a form to be related to the main table of the query using the Link criteria.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Form to be related. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## order

---

#### <span style={{color: '#008000'}}>order</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>order</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the ordering of the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Column for sorting. |
| **order** | _string_ | Meaning of ordering. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## page

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>, <span style={{color: '#FF8000'}}>size</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Returns Page with the items resulting from executing the query in a paged form and other pagination data.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **page** | _int_ | Records page number. |
| **size** | _int_ | Number of records per page. |

##### Return

( _[Values](/docs/library/objects/Values)_ )

Page with items and other pagination data.

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>pagination</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Returns Page with the items resulting from executing the query in a paged form and other pagination data.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **pagination** | _[DBFormPagination](/docs/library/objects/DBFormPagination)_ | Pagination object with pagination settings. |

##### Return

( _[Values](/docs/library/objects/Values)_ )

Page with items and other pagination data.

---

## rightJoin

---

#### <span style={{color: '#008000'}}>rightJoin</span>(<span style={{color: '#FF8000'}}>relation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines an RIGHT JOIN relationship with a table.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **relation** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | RIGHT JOIN type relationship. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## set

---

#### <span style={{color: '#008000'}}>set</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ |   |
| **value** | _java.lang.Object_ |   |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setDebug

---

#### <span style={{color: '#008000'}}>setDebug</span>(<span style={{color: '#FF8000'}}>enabled</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines whether debug is active or not in the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **enabled** | _boolean_ | Whether the debug is active or not. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setDistinct

---

#### <span style={{color: '#008000'}}>setDistinct</span>(<span style={{color: '#FF8000'}}>enabled</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines whether the DISTINCT command will be applied to the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **enabled** | _boolean_ | Whether it will be applied or not. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setFieldsToGet

---

#### <span style={{color: '#008000'}}>setFieldsToGet</span>(<span style={{color: '#FF8000'}}>fields</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the fields that will be obtained in the query

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **fields** | _java.util.List_ | The fields that will be obtained in the query. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setFieldsToSet

---

#### <span style={{color: '#008000'}}>setFieldsToSet</span>(<span style={{color: '#FF8000'}}>fieldsToSet</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **fieldsToSet** | _java.util.List_ |   |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setFormName

---

#### <span style={{color: '#008000'}}>setFormName</span>(<span style={{color: '#FF8000'}}>tableName</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the name of the query's main table.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **tableName** | _string_ | The name of the query's main table. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setGroup

---

#### <span style={{color: '#008000'}}>setGroup</span>(<span style={{color: '#FF8000'}}>order</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormGroup](/docs/library/objects/DBFormGroup)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the query grouping object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **order** | _[DBFormGroup](/docs/library/objects/DBFormGroup)_ | The query grouping object. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setJoin

---

#### <span style={{color: '#008000'}}>setJoin</span>(<span style={{color: '#FF8000'}}>join</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the Join objects (related tables) referring to the main table of the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **join** | _java.util.Map_ | The Join objects (related tables) referring to the main table of the query. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setLimit

---

#### <span style={{color: '#008000'}}>setLimit</span>(<span style={{color: '#FF8000'}}>limit</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the maximum number of records returned by the query (maximum of 1000).

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **limit** | _int_ | Maximum number of records to return, values above 1000 are capped at 1000. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setOrder

---

#### <span style={{color: '#008000'}}>setOrder</span>(<span style={{color: '#FF8000'}}>order</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOrder](/docs/library/objects/DBFormOrder)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the query ordering object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **order** | _[DBFormOrder](/docs/library/objects/DBFormOrder)_ | The query ordering object. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setPagination

---

#### <span style={{color: '#008000'}}>setPagination</span>(<span style={{color: '#FF8000'}}>pagination</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the pagination configuration object (if any) of the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **pagination** | _[DBFormPagination](/docs/library/objects/DBFormPagination)_ | the pagination configuration object of the query. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## setSuboperations

---

#### <span style={{color: '#008000'}}>setSuboperations</span>(<span style={{color: '#FF8000'}}>suboperations</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;org.netuno.tritao.db.form.suboperation.Suboperation&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **suboperations** | _java.util.List_ |   |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Defines the Where object referring to the main table of the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _java.util.List_ | Where object of the query's main table. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## update

---

#### <span style={{color: '#008000'}}>update</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Description

Updates the records matching the query conditions with the values set.

##### Return

( _[Values](/docs/library/objects/Values)_ )

Object with the number of affected records by form.

---

## where

---

#### <span style={{color: '#008000'}}>where</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Adds a Where condition to the query, applied only if the Where is valid.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object with the query conditions. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

## whereIf

---

#### <span style={{color: '#008000'}}>whereIf</span>(<span style={{color: '#FF8000'}}>condition</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Description

Applies the Where condition only if the given condition is true, otherwise the condition is ignored when building the query.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **condition** | _boolean_ | Condition that defines whether the Where will be applied. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object to be conditionally applied. |

##### Return

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Current Query object.

---

