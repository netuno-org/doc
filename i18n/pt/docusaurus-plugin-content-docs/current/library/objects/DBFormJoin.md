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
##### Retorno

( _string_ )


---

## getJoinType

---

#### <span style={{color: '#008000'}}>getJoinType</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>
##### Descrição

Retorna o tipo da junção do relacionamento.

##### Retorno

( _org.netuno.tritao.db.form.join.JoinType_ )

Tipo da junção.

---

## getRelation

---

#### <span style={{color: '#008000'}}>getRelation</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>
##### Descrição

Retorna o objeto com a configuração do relacionamento.

##### Retorno

( _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ )

Objeto com a configuração do relacionamento.

---

## getTable

---

#### <span style={{color: '#008000'}}>getTable</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Descrição

Retorna o nome da tabela principal do relacionamento.

##### Retorno

( _string_ )

Nome da tabela principal do relacionamento.

---

## getWhere

---

#### <span style={{color: '#008000'}}>getWhere</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>
##### Descrição

Retorna o objeto Where com a configuração das condições para a tabela a relacionar.

##### Retorno

( _java.util.List_ )

Objeto Where com a configuração das condições

---

## setAlias

---

#### <span style={{color: '#008000'}}>setAlias</span>(<span style={{color: '#FF8000'}}>alias</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **alias** | _string_ |   |

##### Retorno

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )


---

## setJoinType

---

#### <span style={{color: '#008000'}}>setJoinType</span>(<span style={{color: '#FF8000'}}>juncaoTipo</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>org.netuno.tritao.db.form.join.JoinType</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Descrição

Define o tipo da junção do relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **juncaoTipo** | _org.netuno.tritao.db.form.join.JoinType_ | Tipo da junção. |

##### Retorno

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Objeto Join atual.

---

## setRelation

---

#### <span style={{color: '#008000'}}>setRelation</span>(<span style={{color: '#FF8000'}}>relacao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormRelationship](/docs/library/objects/DBFormRelationship)</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Descrição

Define o objeto com a configuração do relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **relacao** | _[DBFormRelationship](/docs/library/objects/DBFormRelationship)_ | Objeto com a configuração do relacionamento. |

##### Retorno

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Objeto Join atual.

---

## setTable

---

#### <span style={{color: '#008000'}}>setTable</span>(<span style={{color: '#FF8000'}}>nomeTabela</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Descrição

Define o nome da tabela principal do relacionamento.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **nomeTabela** | _string_ | Nome da tabela principal. |

##### Retorno

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Objeto Join atual.

---

## setWhere

---

#### <span style={{color: '#008000'}}>setWhere</span>(<span style={{color: '#FF8000'}}>condicao</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>java.util.List&lt;[DBFormWhere](/docs/library/objects/DBFormWhere)&gt;</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormJoin](/docs/library/objects/DBFormJoin)</span>
##### Descrição

Define o objeto Where com a configuração das condições para a tabela a relacionar.

##### Atributos

| NOME | TIPO | DESCRIÇÃO |
|---|---|---|
| **condicao** | _java.util.List_ | Objeto Where com a configuração das condições |

##### Retorno

( _[DBFormJoin](/docs/library/objects/DBFormJoin)_ )

Objeto Join atual.

---

