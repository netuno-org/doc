---
id: DBFormConditionalOperator
title: DBFormConditionalOperator
sidebar_label: DBFormConditionalOperator
---

Definição da configuração do objeto Condition para construção de condições com o objeto Where

---

## getColumn

---

#### <span style={{color: '#008000'}}>getColumn</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the name of the column to which the condition will be applied.

##### Return

( _string_ )

The name of the column to which the condition will be applied.

---

## getOperator

---

#### <span style={{color: '#008000'}}>getOperator</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.where.DBFormConditionalOperatorType</span>
##### Description

Returns the condition condition operator.

##### Return

( _org.netuno.tritao.db.form.where.DBFormConditionalOperatorType_ )

The condition condition operator.

---

## getRelationOperator

---

#### <span style={{color: '#008000'}}>getRelationOperator</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationalOperator](/docs/library/objects/DBFormRelationalOperator)</span>
##### Description

Returns the relationship settings.

##### Return

( _[DBFormRelationalOperator](/docs/library/objects/DBFormRelationalOperator)_ )

The relationship settings.

---

## getSubCondition

---

#### <span style={{color: '#008000'}}>getSubCondition</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Returns the next level of conditions within the current condition.

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

The next level of conditions within the current condition.

---

## hasSubCondition

---

#### <span style={{color: '#008000'}}>hasSubCondition</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Description

Returns whether the current object has subconditions or not.

##### Return

( _boolean_ )

Whether you have it or not.

---

## setColumn

---

#### <span style={{color: '#008000'}}>setColumn</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)</span>
##### Description

Defines the name of the column to which the condition will be applied.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | The name of the column to which the condition will be applied. |

##### Return

( _[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)_ )

Current Condition object.

---

## setOperator

---

#### <span style={{color: '#008000'}}>setOperator</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.where.DBFormConditionalOperatorType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)</span>
##### Description

Defines the condition condition operator.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _org.netuno.tritao.db.form.where.DBFormConditionalOperatorType_ | The condition condition operator. |

##### Return

( _[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)_ )

Current Condition object.

---

## setRelationOperator

---

#### <span style={{color: '#008000'}}>setRelationOperator</span>(<span style={{color: '#FF8000'}}>relationOperator</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationalOperator](/docs/library/objects/DBFormRelationalOperator)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)</span>
##### Description

Defines the relationship settings.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **relationOperator** | _[DBFormRelationalOperator](/docs/library/objects/DBFormRelationalOperator)_ | The relationship settings. |

##### Return

( _[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)_ )

Current Condition object.

---

## setSubCondition

---

#### <span style={{color: '#008000'}}>setSubCondition</span>(<span style={{color: '#FF8000'}}>subcondition</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)</span>
##### Description

Defines the next level of conditions within the current condition.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **subcondition** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | The next level of conditions within the current condition. |

##### Return

( _[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)_ )

Current Condition object.

---

