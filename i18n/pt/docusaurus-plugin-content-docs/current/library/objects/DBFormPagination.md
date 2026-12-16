---
id: DBFormPagination
title: DBFormPagination
sidebar_label: DBFormPagination
---

Definição do objeto Pagination para configurar a paginação de resultados usando o _db.form.

---

## distinct

---

#### <span style={{color: '#008000'}}>distinct</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna a coluna ou expressão usada na contagem distinta do total de registros.

##### Retorno

( _string_ )

Coluna ou expressão da contagem distinta, ou nulo se não definida.

---

#### <span style={{color: '#008000'}}>distinct</span>(<span style={{color: '#FF8000'}}>distinct</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define a coluna ou expressão usada na contagem distinta do total de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **distinct** | _string_ | Coluna ou expressão usada na contagem distinta do total de registros. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## getDistinct

---

#### <span style={{color: '#008000'}}>getDistinct</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna a coluna ou expressão usada na contagem distinta do total de registros.

##### Retorno

( _string_ )

Coluna ou expressão da contagem distinta, ou nulo se não definida.

---

## getOffset

---

#### <span style={{color: '#008000'}}>getOffset</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Calcula e retorna o deslocamento de registros a partir da página e da quantidade de registros por página.

##### Retorno

( _int_ )

Quantidade de registros ignorados antes do início da página.

---

## getPage

---

#### <span style={{color: '#008000'}}>getPage</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Retorna o número da página atual.

##### Retorno

( _int_ )

Número da página.

---

## getPageSize

---

#### <span style={{color: '#008000'}}>getPageSize</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Retorna a quantidade de registros por página.

##### Retorno

( _int_ )

Quantidade de registros por página.

---

## isUseGroup

---

#### <span style={{color: '#008000'}}>isUseGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Descrição

Verifica se o agrupamento da consulta é aplicado na contagem do total de registros.

##### Retorno

( _boolean_ )

Verdadeiro se o agrupamento é aplicado na contagem.

---

## offset

---

#### <span style={{color: '#008000'}}>offset</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Calcula e retorna o deslocamento de registros a partir da página e da quantidade de registros por página.

##### Retorno

( _int_ )

Quantidade de registros ignorados antes do início da página.

---

#### <span style={{color: '#008000'}}>offset</span>(<span style={{color: '#FF8000'}}>offset</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define o deslocamento de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **offset** | _int_ | Quantidade de registros a serem ignorados antes do início da página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## page

---

#### <span style={{color: '#008000'}}>page</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Retorna o número da página atual.

##### Retorno

( _int_ )

Número da página.

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define o número da página.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **page** | _int_ | Número da página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## setDistinct

---

#### <span style={{color: '#008000'}}>setDistinct</span>(<span style={{color: '#FF8000'}}>distinct</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define a coluna ou expressão usada na contagem distinta do total de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **distinct** | _string_ | Coluna ou expressão usada na contagem distinta do total de registros. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## setOffset

---

#### <span style={{color: '#008000'}}>setOffset</span>(<span style={{color: '#FF8000'}}>offset</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define o deslocamento de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **offset** | _int_ | Quantidade de registros a serem ignorados antes do início da página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## setPage

---

#### <span style={{color: '#008000'}}>setPage</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define o número da página.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **page** | _int_ | Número da página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## setPageSize

---

#### <span style={{color: '#008000'}}>setPageSize</span>(<span style={{color: '#FF8000'}}>pageSize</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define a quantidade de registros por página.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **pageSize** | _int_ | Quantidade de registros por página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## setUseGroup

---

#### <span style={{color: '#008000'}}>setUseGroup</span>(<span style={{color: '#FF8000'}}>useGroup</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define se o agrupamento da consulta deve ser aplicado na contagem do total de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **useGroup** | _boolean_ | Indica se o agrupamento da consulta deve ser aplicado na contagem do total de registros. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## size

---

#### <span style={{color: '#008000'}}>size</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Descrição

Retorna a quantidade de registros por página.

##### Retorno

( _int_ )

Quantidade de registros por página.

---

#### <span style={{color: '#008000'}}>size</span>(<span style={{color: '#FF8000'}}>pageSize</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define a quantidade de registros por página.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **pageSize** | _int_ | Quantidade de registros por página. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

## useGroup

---

#### <span style={{color: '#008000'}}>useGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Descrição

Verifica se o agrupamento da consulta é aplicado na contagem do total de registros.

##### Retorno

( _boolean_ )

Verdadeiro se o agrupamento é aplicado na contagem.

---

#### <span style={{color: '#008000'}}>useGroup</span>(<span style={{color: '#FF8000'}}>useGroup</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Descrição

Define se o agrupamento da consulta deve ser aplicado na contagem do total de registros.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **useGroup** | _boolean_ | Indica se o agrupamento da consulta deve ser aplicado na contagem do total de registros. |

##### Retorno

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Objeto Pagination atual.

---

