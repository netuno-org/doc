---
id: DBFormLink
title: DBFormLink
sidebar_label: DBFormLink
---

Definição da configuração do objeto Link para realcionamento entre formularios.

---

## getAlias

---

#### <span style={{color: '#008000'}}>getAlias</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the alias of the Link object's main form.

##### Return

( _string_ )

The alias of the form.

---

## getForm

---

#### <span style={{color: '#008000'}}>getForm</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the name of the query's main form.

##### Return

( _string_ )

The name of the form.

---

## getJoinType

---

#### <span style={{color: '#008000'}}>getJoinType</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>
##### Description

Returns the join type used in the relationship.

##### Return

( _org.netuno.tritao.db.form.join.JoinType_ )

The join type (INNER_JOIN, LEFT_JOIN or RIGHT_JOIN).

---

## getRelationLink

---

#### <span style={{color: '#008000'}}>getRelationLink</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)</span>
##### Description

Returns the relationship configuration.

##### Return

( _[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)_ )

Relationship configuration.

---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Description

Returns the filter configuration for the Link object's main form.

##### Return

( _java.util.List_ )

The filters configuration

---

## link

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines a second relationship level on the current Link object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Name of the form to be listed. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines a second relationship level on the current Link object, with an alias for the related form.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **formLink** | _string_ | Name of the form to be linked. |
| **alias** | _string_ | The alias of the linked form. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Adds an already configured Link object as a second relationship level on the current Link object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | The Link object to be linked. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## setAlias

---

#### <span style={{color: '#008000'}}>setAlias</span>(<span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the alias of the Link object's main form.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **alias** | _string_ | The alias of the form. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## setForm

---

#### <span style={{color: '#008000'}}>setForm</span>(<span style={{color: '#FF8000'}}>form</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the name of the query's main form.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **form** | _string_ | The name of the form |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## setJoinType

---

#### <span style={{color: '#008000'}}>setJoinType</span>(<span style={{color: '#FF8000'}}>joinType</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the join type used in the relationship.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **joinType** | _org.netuno.tritao.db.form.join.JoinType_ | The join type (INNER_JOIN, LEFT_JOIN or RIGHT_JOIN). |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## setRelationLink

---

#### <span style={{color: '#008000'}}>setRelationLink</span>(<span style={{color: '#FF8000'}}>relationLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the relationship configuration.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **relationLink** | _[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)_ | The relationship configuration. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the filter configuration for the Link object's main form.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _java.util.List_ | The filters configuration. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## where

---

#### <span style={{color: '#008000'}}>where</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Adds a filter to the linked form, if the filter is valid.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | The filter configuration. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## whereIf

---

#### <span style={{color: '#008000'}}>whereIf</span>(<span style={{color: '#FF8000'}}>condition</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Adds a filter to the linked form only if the condition is true.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **condition** | _boolean_ | The condition that determines whether the filter is added. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | The filter configuration. |

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## withInner

---

#### <span style={{color: '#008000'}}>withInner</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the relationship join type as INNER JOIN.

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## withLeft

---

#### <span style={{color: '#008000'}}>withLeft</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the relationship join type as LEFT JOIN.

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

## withRight

---

#### <span style={{color: '#008000'}}>withRight</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Description

Defines the relationship join type as RIGHT JOIN.

##### Return

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Current Link object.

---

