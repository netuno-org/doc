---
id: DBFormJoin
title: DBFormJoin
sidebar_label: DBFormJoin
---

Definição da configuração do objeto Join para consultas simplificadas.

---

## getAlias

---

#### <span style={{color: '#008000'}}>getAlias</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Return

( _string_ )


---

## getJoinType

---

#### <span style={{color: '#008000'}}>getJoinType</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>
##### Description

Returns the type of the joint or the relationship.

##### Return

( _org.netuno.tritao.db.form.join.JoinType_ )

The type of the joint

---

## getRelation

---

#### <span style={{color: '#008000'}}>getRelation</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Description

Returns the object with the relationship configuration.

##### Return

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

The object with the relationship configuration.

---

## getTable

---

#### <span style={{color: '#008000'}}>getTable</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the name of the relationship's main table.

##### Return

( _string_ )

The name of the relationship's main table.

---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Description

Returns the Where object with the configuration of conditions for the table to be related.

##### Return

( _java.util.List_ )

The Where object with the configuration of conditions

---

## setAlias

---

#### <span style={{color: '#008000'}}>setAlias</span>(<span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **alias** | _string_ |   |

##### Return

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )


---

## setJoinType

---

#### <span style={{color: '#008000'}}>setJoinType</span>(<span style={{color: '#FF8000'}}>joinType</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Description

Defines the type of the joint or the relationship.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **joinType** | _org.netuno.tritao.db.form.join.JoinType_ | The type of the joint. |

##### Return

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Current Join object.

---

## setRelation

---

#### <span style={{color: '#008000'}}>setRelation</span>(<span style={{color: '#FF8000'}}>ralation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Description

Defines the object with the relationship configuration.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **ralation** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | The object with the relationship configuration. |

##### Return

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Current Join object.

---

## setTable

---

#### <span style={{color: '#008000'}}>setTable</span>(<span style={{color: '#FF8000'}}>tableName</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Description

Defines the name of the relationship's main table.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **tableName** | _string_ | The name of the query's main table. |

##### Return

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Current Join object.

---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Description

Defines the Where object with the configuration of conditions for the table to be related.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _java.util.List_ | The Where object with the configuration of conditions |

##### Return

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Current Join object.

---

