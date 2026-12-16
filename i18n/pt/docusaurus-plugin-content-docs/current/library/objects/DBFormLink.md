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
##### Descrição

Retorna o alias do formulário principal do objeto Link.

##### Retorno

( _string_ )

Alias do formulário.

---

## getForm

---

#### <span style={{color: '#008000'}}>getForm</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome do formulario principal da consulta.

##### Retorno

( _string_ )

Nome do formulario.

---

## getJoinType

---

#### <span style={{color: '#008000'}}>getJoinType</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>
##### Descrição

Retorna o tipo de junção usado no relacionamento.

##### Retorno

( _org.netuno.tritao.db.form.join.JoinType_ )

Tipo de junção (INNER_JOIN, LEFT_JOIN ou RIGHT_JOIN).

---

## getRelationLink

---

#### <span style={{color: '#008000'}}>getRelationLink</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)</span>
##### Descrição

Retorna a configuração do relacionamento.

##### Retorno

( _[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)_ )

Configuração do relacionamento.

---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Descrição

Retorna a configuração dos filtros para o formulario principal do objeto Link.

##### Retorno

( _java.util.List_ )

Configuração dos filtros.

---

## link

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define um segundo nivel de relacionamento no objeto Link atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Nome do formulario a relacionar. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define um segundo nível de relacionamento no objeto Link atual, com um alias para o formulário relacionado.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Nome do formulário a relacionar. |
| **alias** | _string_ | Alias do formulário relacionado. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Adiciona um objeto Link já configurado como segundo nível de relacionamento no objeto Link atual.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Objeto Link a relacionar. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## setAlias

---

#### <span style={{color: '#008000'}}>setAlias</span>(<span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o alias do formulário principal do objeto Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **alias** | _string_ | Alias do formulário. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## setForm

---

#### <span style={{color: '#008000'}}>setForm</span>(<span style={{color: '#FF8000'}}>form</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o nome do formulario principal da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **form** | _string_ | Nome do formulario. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## setJoinType

---

#### <span style={{color: '#008000'}}>setJoinType</span>(<span style={{color: '#FF8000'}}>joinType</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o tipo de junção usado no relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **joinType** | _org.netuno.tritao.db.form.join.JoinType_ | Tipo de junção (INNER_JOIN, LEFT_JOIN ou RIGHT_JOIN). |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## setRelationLink

---

#### <span style={{color: '#008000'}}>setRelationLink</span>(<span style={{color: '#FF8000'}}>relationLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define a configuração do relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relationLink** | _[DBFormRelationshipLink](/docs/library/objects/DBFormRelationshipLink)_ | configuração do relacionamento. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define a configuração dos filtros para o formulario principal do objeto Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _java.util.List_ | configuração dos filtros. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## where

---

#### <span style={{color: '#008000'}}>where</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Adiciona um filtro ao formulário relacionado, caso o filtro seja válido.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Configuração do filtro. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## whereIf

---

#### <span style={{color: '#008000'}}>whereIf</span>(<span style={{color: '#FF8000'}}>condition</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Adiciona um filtro ao formulário relacionado somente se a condição for verdadeira.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **condition** | _boolean_ | Condição que determina se o filtro será adicionado. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Configuração do filtro. |

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## withInner

---

#### <span style={{color: '#008000'}}>withInner</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o tipo de junção do relacionamento como INNER JOIN.

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## withLeft

---

#### <span style={{color: '#008000'}}>withLeft</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o tipo de junção do relacionamento como LEFT JOIN.

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

## withRight

---

#### <span style={{color: '#008000'}}>withRight</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>
##### Descrição

Define o tipo de junção do relacionamento como RIGHT JOIN.

##### Retorno

( _[DBFormLink](/docs/library/objects/DBFormLink)_ )

Objeto Link atual.

---

