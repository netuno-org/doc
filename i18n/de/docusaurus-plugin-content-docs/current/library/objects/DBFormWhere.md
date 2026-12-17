---
id: DBFormWhere
title: DBFormWhere
sidebar_label: DBFormWhere
---

Definição da configuração do objeto Where para construção de condições nas consultas com o recurso _db.form()

---

## and

---

#### <span style={{color: '#008000'}}>and</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines a condition with the conditional AND operator on the Where object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Column to which the condition will be applied. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

#### <span style={{color: '#008000'}}>and</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines a second level conditions with the conditional AND operator on the Where object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object of the next level. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

## contains

---

#### <span style={{color: '#008000'}}>contains</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that includes the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## different

---

#### <span style={{color: '#008000'}}>different</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that differs from the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## endsWith

---

#### <span style={{color: '#008000'}}>endsWith</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that ends with the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## equal

---

#### <span style={{color: '#008000'}}>equal</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exact to the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## equals

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _boolean_ | Boolean to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Number</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Number_ | Number to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>arg0</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **arg0** | _java.lang.Object_ |   |

##### Return

( _boolean_ )


---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _string_ | Text to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>date</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Date</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **date** | _java.sql.Date_ | Date to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>time</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Time</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **time** | _java.sql.Time_ | Time to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>timestamp</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Timestamp</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **timestamp** | _java.sql.Timestamp_ | Date and time (Timestamp) to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>localDate</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalDate</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **localDate** | _java.time.LocalDate_ | Local date (LocalDate) to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>localDateTime</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalDateTime</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **localDateTime** | _java.time.LocalDateTime_ | Local date and time (LocalDateTime) to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>localTime</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalTime</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **localTime** | _java.time.LocalTime_ | Local time (LocalTime) to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>uid</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.UUID</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is exactly equal to the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **uid** | _java.util.UUID_ | UUID to be compared. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## getConditions

---

#### <span style={{color: '#008000'}}>getConditions</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)&gt;</span>
##### Description

Returns the other nested conditions of the object.

##### Return

( _java.util.List_ )

The other nested conditions of the object.

---

## getTable

---

#### <span style={{color: '#008000'}}>getTable</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the name of the table to which the condition will be applied.

##### Return

( _string_ )

The name of the table to which the condition will be applied.

---

## greaterOrEqualsThan

---

#### <span style={{color: '#008000'}}>greaterOrEqualsThan</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters out any occurrence that is greater or equals than the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## greaterThan

---

#### <span style={{color: '#008000'}}>greaterThan</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters out any occurrence that is greater than the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## in

---

#### <span style={{color: '#008000'}}>in</span>(<span style={{color: '#FF8000'}}>values</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is equal to any of the given patterns.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **values** | _java.lang.Object[]_ | Conditional values. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>in</span>(<span style={{color: '#FF8000'}}>values</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is equal to any of the given patterns.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **values** | _java.lang.Object_ | Conditional values. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## inRaw

---

#### <span style={{color: '#008000'}}>inRaw</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ |   |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )


---

## isValid

---

#### <span style={{color: '#008000'}}>isValid</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Return

( _boolean_ )


---

## lessOrEqualsThan

---

#### <span style={{color: '#008000'}}>lessOrEqualsThan</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters out any occurrence that is less or equals than the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## lessThan

---

#### <span style={{color: '#008000'}}>lessThan</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters out any occurrence that is less than the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notContains

---

#### <span style={{color: '#008000'}}>notContains</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that does not contain the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Condition value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notEndsWith

---

#### <span style={{color: '#008000'}}>notEndsWith</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that does not end with the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Condition value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notEqual

---

#### <span style={{color: '#008000'}}>notEqual</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is different from the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Condition value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notEquals

---

#### <span style={{color: '#008000'}}>notEquals</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is different from the given value.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Condition value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notIn

---

#### <span style={{color: '#008000'}}>notIn</span>(<span style={{color: '#FF8000'}}>values</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is different any of the given patterns.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **values** | _java.lang.Object[]_ | Conditional values. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

#### <span style={{color: '#008000'}}>notIn</span>(<span style={{color: '#FF8000'}}>values</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that is different any of the given patterns.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **values** | _java.lang.Object_ | Conditional values. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## notStartsWith

---

#### <span style={{color: '#008000'}}>notStartsWith</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that does not start with the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Condition value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

## or

---

#### <span style={{color: '#008000'}}>or</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines a condition with the conditional OR operator on the Where object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **column** | _string_ | Column to which the condition will be applied. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

#### <span style={{color: '#008000'}}>or</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines a second level conditions with the conditional OR operator on the Where object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Where object of the next level. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

## setConditions

---

#### <span style={{color: '#008000'}}>setConditions</span>(<span style={{color: '#FF8000'}}>conditions</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines the other nested conditions of the object.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **conditions** | _java.util.List_ | The other nested conditions of the object. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

## setTable

---

#### <span style={{color: '#008000'}}>setTable</span>(<span style={{color: '#FF8000'}}>tableName</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Defines the name of the table to which the condition will be applied.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **tableName** | _string_ | The name of the table to which the condition will be applied. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Current Where object.

---

## setValid

---

#### <span style={{color: '#008000'}}>setValid</span>(<span style={{color: '#FF8000'}}>valid</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **valid** | _boolean_ |   |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )


---

## startsWith

---

#### <span style={{color: '#008000'}}>startsWith</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Description

Relational operator that filters any occurrence that starts with the given pattern.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **value** | _java.lang.Object_ | Conditional value. |

##### Return

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Relational operator.

---

