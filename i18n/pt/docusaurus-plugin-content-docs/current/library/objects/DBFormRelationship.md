---
id: DBFormRelationship
title: DBFormRelationship
sidebar_label: DBFormRelationship
---

Definição da configuração do objeto Relation para configurar relacionamentos entre tabelas com Join.

---

## getAlias

---

#### <span style={{color: '#008000'}}>getAlias</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Retorno

( _string_ )


---

## getColumn

---

#### <span style={{color: '#008000'}}>getColumn</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome da coluna que será usada no relacionamento.

##### Retorno

( _string_ )

Nome da coluna.

---

## getSubRelations

---

#### <span style={{color: '#008000'}}>getSubRelations</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>
##### Descrição

Retorna os sub relacionamentos do objeto atual.

##### Retorno

( _java.util.Map_ )

Sub relacionamentos

---

## getTableName

---

#### <span style={{color: '#008000'}}>getTableName</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome da tabela a ser relacionado.

##### Retorno

( _string_ )

Nome da tabela.

---

## getType

---

#### <span style={{color: '#008000'}}>getType</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.RelationshipType</span>
##### Descrição

Retorna o tipo do relacionamento.

##### Retorno

( _org.netuno.tritao.db.form.join.RelationshipType_ )

Tipo do relacionamento.

---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>
##### Descrição

Retorna as configurações do filtro.

##### Retorno

( _[DBFormWhere](/docs/library/objects/DBFormWhere)_ )

Configurações do filtro.

---

## join

---

#### <span style={{color: '#008000'}}>join</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define um segundo nivel de relação INNER JOIN no objeto atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação INNER JOIN de segundo nivel. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## leftJoin

---

#### <span style={{color: '#008000'}}>leftJoin</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define um segundo nivel de relação LEFT JOIN no objeto atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação LEFT JOIN de segundo nivel. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## rightJoin

---

#### <span style={{color: '#008000'}}>rightJoin</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define um segundo nivel de relação RIGHT JOIN no objeto atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação RIGHT JOIN de segundo nivel. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## setAlias

---

#### <span style={{color: '#008000'}}>setAlias</span>(<span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **alias** | _string_ |   |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )


---

## setColumn

---

#### <span style={{color: '#008000'}}>setColumn</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define o nome da coluna que será usada no relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Nome da coluna. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## setSubRelations

---

#### <span style={{color: '#008000'}}>setSubRelations</span>(<span style={{color: '#FF8000'}}>subRelacionamentos</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define os sub relacionamentos do objeto atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **subRelacionamentos** | _java.util.Map_ | Sub relacionamentos. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## setTableName

---

#### <span style={{color: '#008000'}}>setTableName</span>(<span style={{color: '#FF8000'}}>tabelaNome</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define o nome da tabela a ser relacionado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **tabelaNome** | _string_ | Nome da tabela. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## setType

---

#### <span style={{color: '#008000'}}>setType</span>(<span style={{color: '#FF8000'}}>tipo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.RelationshipType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define o tipo do relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **tipo** | _org.netuno.tritao.db.form.join.RelationshipType_ | Tipo do relacionamento. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>filtro</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define as configurações do filtro.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **filtro** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Configurações do filtro. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## where

---

#### <span style={{color: '#008000'}}>where</span>(<span style={{color: '#FF8000'}}>filtro</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Define as configurações do filtro.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **filtro** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Configurações do filtro. |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto Relation atual.

---

## whereIf

---

#### <span style={{color: '#008000'}}>whereIf</span>(<span style={{color: '#FF8000'}}>condition</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **condition** | _boolean_ |   |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ |   |

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )


---

