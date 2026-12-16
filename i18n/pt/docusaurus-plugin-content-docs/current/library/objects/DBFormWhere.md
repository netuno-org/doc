---
id: DBFormWhere
title: DBFormWhere
sidebar_label: DBFormWhere
---

Definição da configuração do objeto Where para construção de condições nas consultas com o recurso _db.form()

---

## and

---

#### <span style={{color: '#008000'}}>and</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define uma condição com o operador condicional AND no objeto Where.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Coluna a qual será aplicado a condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

#### <span style={{color: '#008000'}}>and</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define um segundo nivel condições com o operador condicional AND no objeto Where.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where do proximo nivel. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

## contains

---

#### <span style={{color: '#008000'}}>contains</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que inclua o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## different

---

#### <span style={{color: '#008000'}}>different</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que diferente do padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## endsWith

---

#### <span style={{color: '#008000'}}>endsWith</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que termina com o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## equal

---

#### <span style={{color: '#008000'}}>equal</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## equals

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _boolean_ | Booleano a ser comparado. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Number</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Number_ | Número a ser comparado. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>arg0</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **arg0** | _java.lang.Object_ |   |

##### Retorno

( _boolean_ )


---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _string_ | Texto a ser comparado. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>data</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Date</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **data** | _java.sql.Date_ | Data (Date) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>hora</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Time</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **hora** | _java.sql.Time_ | Hora (Time) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>dataHora</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.sql.Timestamp</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **dataHora** | _java.sql.Timestamp_ | Data e hora (Timestamp) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>dataLocal</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalDate</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **dataLocal** | _java.time.LocalDate_ | Data local (LocalDate) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>dataHoraLocal</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalDateTime</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **dataHoraLocal** | _java.time.LocalDateTime_ | Data e hora local (LocalDateTime) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>horaLocal</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.time.LocalTime</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **horaLocal** | _java.time.LocalTime_ | Hora local (LocalTime) a ser comparada. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>equals</span>(<span style={{color: '#FF8000'}}>uid</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.UUID</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja exata ao valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **uid** | _java.util.UUID_ | UUID a ser comparado. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## getConditions

---

#### <span style={{color: '#008000'}}>getConditions</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)&gt;</span>
##### Descrição

Retorna as demais condições aninhadas do objeto.

##### Retorno

( _java.util.List_ )

Demais condições aninhadas do objeto.

---

## getTable

---

#### <span style={{color: '#008000'}}>getTable</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome da tabela a qual será aplicado a condição.

##### Retorno

( _string_ )

Nome da tabela a qual será aplicado a condição.

---

## greaterOrEqualsThan

---

#### <span style={{color: '#008000'}}>greaterOrEqualsThan</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja maior ou igual que o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## greaterThan

---

#### <span style={{color: '#008000'}}>greaterThan</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja maior que o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## in

---

#### <span style={{color: '#008000'}}>in</span>(<span style={{color: '#FF8000'}}>valores</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja igual a algum dos padrões informados.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valores** | _java.lang.Object[]_ | Volores da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>in</span>(<span style={{color: '#FF8000'}}>valores</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja igual a algum dos padrões informados.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valores** | _java.lang.Object_ | Volores da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## inRaw

---

#### <span style={{color: '#008000'}}>inRaw</span>(<span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **value** | _java.lang.Object_ |   |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )


---

## isValid

---

#### <span style={{color: '#008000'}}>isValid</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Retorno

( _boolean_ )


---

## lessOrEqualsThan

---

#### <span style={{color: '#008000'}}>lessOrEqualsThan</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja menor ou igual que o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## lessThan

---

#### <span style={{color: '#008000'}}>lessThan</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja menor que o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notContains

---

#### <span style={{color: '#008000'}}>notContains</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que não contém o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Valor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notEndsWith

---

#### <span style={{color: '#008000'}}>notEndsWith</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que não termina com o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Valor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notEqual

---

#### <span style={{color: '#008000'}}>notEqual</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja diferente do valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Valor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notEquals

---

#### <span style={{color: '#008000'}}>notEquals</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja diferente do valor informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Valor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notIn

---

#### <span style={{color: '#008000'}}>notIn</span>(<span style={{color: '#FF8000'}}>valores</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja diferente de algum dos padrões informados.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valores** | _java.lang.Object[]_ | Volores da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

#### <span style={{color: '#008000'}}>notIn</span>(<span style={{color: '#FF8000'}}>valores</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que seja diferente de algum dos padrões informados.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valores** | _java.lang.Object_ | Volores da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## notStartsWith

---

#### <span style={{color: '#008000'}}>notStartsWith</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que não inicia com o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Valor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

## or

---

#### <span style={{color: '#008000'}}>or</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define uma condição com o operador condicional OR no objeto Where.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Coluna a qual será aplicado a condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

#### <span style={{color: '#008000'}}>or</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define um segundo nivel condições com o operador condicional OR no objeto Where.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where do proximo nivel. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

## setConditions

---

#### <span style={{color: '#008000'}}>setConditions</span>(<span style={{color: '#FF8000'}}>conditions</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormConditionalOperator](/docs/library/objects/DBFormConditionalOperator)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define as demais condições aninhadas do objeto.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **conditions** | _java.util.List_ | Demais condições aninhadas do objeto. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

## setTable

---

#### <span style={{color: '#008000'}}>setTable</span>(<span style={{color: '#FF8000'}}>nomeTabela</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Define o nome da tabela a qual será aplicado a condição.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **nomeTabela** | _string_ | Nome da tabela a qual será aplicado a condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Objeto Where atual.

---

## setValid

---

#### <span style={{color: '#008000'}}>setValid</span>(<span style={{color: '#FF8000'}}>valid</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valid** | _boolean_ |   |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )


---

## startsWith

---

#### <span style={{color: '#008000'}}>startsWith</span>(<span style={{color: '#FF8000'}}>valor</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Operador relacional que filtra qualquer ocorrência que inicia com o padrão informado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **valor** | _java.lang.Object_ | Volor da condição. |

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Operador relacional.

---

