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
##### Descrição

Retorna todos os registros resultantes da execução da consulta, caso nenhum, retorna uma lista vazia.

##### Retorno

( _java.util.List_ )

Lista de registros.

---

## count

---

#### <span style={{color: '#008000'}}>count</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>long</span>
##### Descrição

Retorna a quantidade de registros que correspondem às condições da consulta.

##### Retorno

( _long_ )

Quantidade de registros.

---

## debug

---

#### <span style={{color: '#008000'}}>debug</span>(<span style={{color: '#FF8000'}}>ativo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Ativa ou desativa o debug da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **ativo** | _boolean_ | Se o debug deve estar ativo ou não. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## delete

---

#### <span style={{color: '#008000'}}>delete</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Retorno

( _[Values](/docs/library/objects/Values)_ )


---

#### <span style={{color: '#008000'}}>delete</span>(<span style={{color: '#FF8000'}}>forms</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **forms** | _string[]_ |   |

##### Retorno

( _[Values](/docs/library/objects/Values)_ )


---

## distinct

---

#### <span style={{color: '#008000'}}>distinct</span>(<span style={{color: '#FF8000'}}>activo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define se será aplicado o comando DISTINCT á consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **activo** | _boolean_ | Se será aplicado ou não. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## first

---

#### <span style={{color: '#008000'}}>first</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Retorna o primeiro registro resultante da execução da consulta, caso nenhum, retorna null.

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Primeiro registro do resultado.

---

## form

---

#### <span style={{color: '#008000'}}>form</span>(<span style={{color: '#FF8000'}}>suboperation</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **suboperation** | _[DBFormOperation](/docs/library/objects/DBFormOperation)_ |   |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

#### <span style={{color: '#008000'}}>form</span>(<span style={{color: '#FF8000'}}>formToLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>, <span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formToLink** | _[DBFormOperation](/docs/library/objects/DBFormOperation)_ |   |
| **alias** | _string_ |   |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## get

---

#### <span style={{color: '#008000'}}>get</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Adiciona uma coluna a ser retornada pela consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Nome da coluna a ser retornada. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>get</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>apelido</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Adiciona uma coluna a ser retornada pela consulta com um apelido (alias).

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Nome da coluna a ser retornada. |
| **apelido** | _string_ | Apelido da coluna no resultado da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## getFieldsToGet

---

#### <span style={{color: '#008000'}}>getFieldsToGet</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>
##### Descrição

Retorna os campos que serão obtidos na consulta.

##### Retorno

( _java.util.List_ )

Campos que serão obtidos na consulta.

---

## getFieldsToSet

---

#### <span style={{color: '#008000'}}>getFieldsToSet</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>
##### Retorno

( _java.util.List_ )


---

## getFormName

---

#### <span style={{color: '#008000'}}>getFormName</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome da tabela principal da consulta.

##### Retorno

( _string_ )

Nome da tabela principal da consulta.

---

## getGroup

---

#### <span style={{color: '#008000'}}>getGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormGroup](/docs/library/objects/DBFormGroup)</span>
##### Descrição

Retorna o objeto de agrupamento da consulta.

##### Retorno

( _[DBFormGroup](/docs/library/objects/DBFormGroup)_ )

Objeto de agrupamento da consulta.

---

## getJoin

---

#### <span style={{color: '#008000'}}>getJoin</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>
##### Descrição

Retorna os objetos Join (tabelas relacionadas) referente a tabela principal da consulta.

##### Retorno

( _java.util.Map_ )

Objetos Join (tabelas relacionadas) referente a tabela principal da consulta.

---

## getLimit

---

#### <span style={{color: '#008000'}}>getLimit</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Retorno

( _int_ )


---

## getOrder

---

#### <span style={{color: '#008000'}}>getOrder</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOrder](/docs/library/objects/DBFormOrder)</span>
##### Descrição

Retorna o objeto de ordenação da consulta.

##### Retorno

( _[DBFormOrder](/docs/library/objects/DBFormOrder)_ )

Objeto de ordenação da consulta.

---

## getPagination

---

#### <span style={{color: '#008000'}}>getPagination</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Retorna o objeto de configuração da paginação (se houver) da consulta.

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto de configuração da paginação (se houver) da consulta.

---

## getSuboperations

---

#### <span style={{color: '#008000'}}>getSuboperations</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;org.netuno.tritao.db.form.suboperation.Suboperation&gt;</span>
##### Retorno

( _java.util.List_ )


---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Descrição

Retorna o object Where referente a tabela principal da consulta.

##### Retorno

( _java.util.List_ )

Objeto Where da tabela principal da consulta.

---

## group

---

#### <span style={{color: '#008000'}}>group</span>(<span style={{color: '#FF8000'}}>colunas</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string[]</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o agrupamento (GROUP BY) da consulta por uma ou mais colunas.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **colunas** | _string[]_ | Colunas para agrupamento. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>group</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o agrupamento (GROUP BY) da consulta por uma coluna.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Coluna para agrupamento. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## insert

---

#### <span style={{color: '#008000'}}>insert</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Insere um novo registro com os valores definidos na consulta.

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Objeto com o ID do registro inserido.

---

## insertAndReturn

---

#### <span style={{color: '#008000'}}>insertAndReturn</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Insere um novo registro com os valores definidos na consulta e retorna o registro inserido.

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Registro inserido.

---

## isDebug

---

#### <span style={{color: '#008000'}}>isDebug</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Descrição

Retorna se o debug está ativo ou não na consulta.

##### Retorno

( _boolean_ )

Se o debug está ativo ou não na consulta.

---

## isDistinct

---

#### <span style={{color: '#008000'}}>isDistinct</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Descrição

Retorna se será aplicado o comando DISTINCT á consulta.

##### Retorno

( _boolean_ )

Se será aplicado ou não.

---

## join

---

#### <span style={{color: '#008000'}}>join</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define uma relacão de tipo INNER JOIN com uma tabela.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação do tipo INNER JOIN. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## leftJoin

---

#### <span style={{color: '#008000'}}>leftJoin</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define uma relacão de tipo LEFT JOIN com uma tabela.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação do tipo LEFT JOIN. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## limit

---

#### <span style={{color: '#008000'}}>limit</span>(<span style={{color: '#FF8000'}}>limite</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o número máximo de registros retornados pela consulta (máximo de 1000).

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **limite** | _int_ | Número máximo de registros a retornar, valores acima de 1000 são limitados a 1000. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## link

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define um formulario para ser relacionado com a tabela principal da consulta usando os criterios do Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Formulario a ser relacionada. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define um formulario para ser relacionado com a tabela principal da consulta usando os critérios do Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Formulario a ser relacionada. |
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Objeto Link com uma subrelação. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define um formulario para ser relacionado com a tabela principal da consulta usando os criterios do Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Formulario a ser relacionada. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where com as condições referente ao formulario que deseja relacionar. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>, <span style={{color: '#FF8000'}}>link</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define um formulario para ser relacionado com a tabela principal da consulta usando os critérios do Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _string_ | Formulario a ser relacionada. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where com as condições referente ao formulario que deseja relacionar. |
| **link** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Objeto Link com uma subrelação. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

#### <span style={{color: '#008000'}}>link</span>(<span style={{color: '#FF8000'}}>formLink</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormLink](/docs/library/objects/DBFormLink)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define um formulario para ser relacionado com a tabela principal da consulta usando os criterios do Link.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **formLink** | _[DBFormLink](/docs/library/objects/DBFormLink)_ | Formulario a ser relacionada. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## order

---

#### <span style={{color: '#008000'}}>order</span>(<span style={{color: '#FF8000'}}>coluna</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>sentido</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define a ordenação da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **coluna** | _string_ | Coluna para ordenação. |
| **sentido** | _string_ | Sentido da ordenação. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## page

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>, <span style={{color: '#FF8000'}}>size</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Retorna Pagina com os items resultante da execução da consulta de forma paginada e demais dados da paginação.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **page** | _int_ | Numero da página de rigistos. |
| **size** | _int_ | Quantidade de registos por página. |

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Pagina com os items e demais dados da paginação.

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>paginacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Retorna Pagina com os items resultante da execução da consulta de forma paginada e demais dados da paginação.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **paginacao** | _[DBFormPagination](/docs/library/objects/DBFormPagination)_ | Objeto Pagination com as configurações da paginação. |

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Pagina com os items e demais dados da paginação.

---

## rightJoin

---

#### <span style={{color: '#008000'}}>rightJoin</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define uma relacão de tipo RIGHT JOIN com uma tabela.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Relação do tipo RIGHT JOIN. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## set

---

#### <span style={{color: '#008000'}}>set</span>(<span style={{color: '#FF8000'}}>column</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>, <span style={{color: '#FF8000'}}>value</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.lang.Object</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **column** | _string_ |   |
| **value** | _java.lang.Object_ |   |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setDebug

---

#### <span style={{color: '#008000'}}>setDebug</span>(<span style={{color: '#FF8000'}}>activo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define se o debug está ativo ou não na consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **activo** | _boolean_ | Se o debug está ativo ou não. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setDistinct

---

#### <span style={{color: '#008000'}}>setDistinct</span>(<span style={{color: '#FF8000'}}>activo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define se será aplicado o comando DISTINCT á consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **activo** | _boolean_ | Se será aplicado ou não. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setFieldsToGet

---

#### <span style={{color: '#008000'}}>setFieldsToGet</span>(<span style={{color: '#FF8000'}}>campos</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define os campos que serão obtidos na consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **campos** | _java.util.List_ | Campos que serão obtidos na consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setFieldsToSet

---

#### <span style={{color: '#008000'}}>setFieldsToSet</span>(<span style={{color: '#FF8000'}}>fieldsToSet</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormField](/docs/library/objects/DBFormField)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **fieldsToSet** | _java.util.List_ |   |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setFormName

---

#### <span style={{color: '#008000'}}>setFormName</span>(<span style={{color: '#FF8000'}}>nomeTabela</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o nome da tabela principal da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **nomeTabela** | _string_ | Nome da tabela principal. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setGroup

---

#### <span style={{color: '#008000'}}>setGroup</span>(<span style={{color: '#FF8000'}}>order</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormGroup](/docs/library/objects/DBFormGroup)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o objeto de agrupamento da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **order** | _[DBFormGroup](/docs/library/objects/DBFormGroup)_ | Objeto de ordenação da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setJoin

---

#### <span style={{color: '#008000'}}>setJoin</span>(<span style={{color: '#FF8000'}}>join</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values) &#124; [DataSchema](/docs/library/objects/DataSchema) | java.util.Map</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define os objetos Join (tabelas relacionadas) referente a tabela principal da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **join** | _java.util.Map_ | Objetos Join (tabelas relacionadas) referente a tabela principal da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setLimit

---

#### <span style={{color: '#008000'}}>setLimit</span>(<span style={{color: '#FF8000'}}>limite</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o número máximo de registros retornados pela consulta (máximo de 1000).

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **limite** | _int_ | Número máximo de registros a retornar, valores acima de 1000 são limitados a 1000. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setOrder

---

#### <span style={{color: '#008000'}}>setOrder</span>(<span style={{color: '#FF8000'}}>order</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOrder](/docs/library/objects/DBFormOrder)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o objeto de ordenação da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **order** | _[DBFormOrder](/docs/library/objects/DBFormOrder)_ | Objeto de ordenação da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setPagination

---

#### <span style={{color: '#008000'}}>setPagination</span>(<span style={{color: '#FF8000'}}>paginacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o objeto de configuração da paginação (se houver) da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **paginacao** | _[DBFormPagination](/docs/library/objects/DBFormPagination)_ | objeto de configuração da paginação da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## setSuboperations

---

#### <span style={{color: '#008000'}}>setSuboperations</span>(<span style={{color: '#FF8000'}}>suboperations</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;org.netuno.tritao.db.form.suboperation.Suboperation&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **suboperations** | _java.util.List_ |   |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )


---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Define o object Where referente a tabela principal da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _java.util.List_ | Objeto Where da tabela principal da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## update

---

#### <span style={{color: '#008000'}}>update</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[Values](/docs/library/objects/Values)</span>
##### Descrição

Atualiza os registros que correspondem às condições da consulta com os valores definidos.

##### Retorno

( _[Values](/docs/library/objects/Values)_ )

Objeto com a quantidade de registros afetados por formulário.

---

## where

---

#### <span style={{color: '#008000'}}>where</span>(<span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Adiciona uma condição Where à consulta, aplicada somente se o Where for válido.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where com as condições da consulta. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

## whereIf

---

#### <span style={{color: '#008000'}}>whereIf</span>(<span style={{color: '#FF8000'}}>condicao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>, <span style={{color: '#FF8000'}}>where</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormWhere](/docs/library/objects/DBFormWhere)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormOperation](/docs/library/objects/DBFormOperation)</span>
##### Descrição

Aplica a condição Where somente se a condição informada for verdadeira, caso contrário a condição é ignorada na construção da consulta.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **condicao** | _boolean_ | Condição que define se o Where será aplicado. |
| **where** | _[DBFormWhere](/docs/library/objects/DBFormWhere)_ | Objeto Where a ser aplicado condicionalmente. |

##### Retorno

( _[DBFormOperation](/docs/library/objects/DBFormOperation)_ )

Objeto Query atual.

---

