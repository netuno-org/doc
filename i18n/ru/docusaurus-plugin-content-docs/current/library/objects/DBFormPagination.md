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
##### Description

Returns the column or expression used in the distinct count of the total records.

##### Return

( _string_ )

The column or expression of the distinct count, or null if not defined.

---

#### <span style={{color: '#008000'}}>distinct</span>(<span style={{color: '#FF8000'}}>distinct</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the column or expression used in the distinct count of the total records.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **distinct** | _string_ | The column or expression used in the distinct count of the total records. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## getDistinct

---

#### <span style={{color: '#008000'}}>getDistinct</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>
##### Description

Returns the column or expression used in the distinct count of the total records.

##### Return

( _string_ )

The column or expression of the distinct count, or null if not defined.

---

## getOffset

---

#### <span style={{color: '#008000'}}>getOffset</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Calculates and returns the record offset based on the page and the number of records per page.

##### Return

( _int_ )

The number of records skipped before the start of the page.

---

## getPage

---

#### <span style={{color: '#008000'}}>getPage</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Returns the current page number.

##### Return

( _int_ )

The page number.

---

## getPageSize

---

#### <span style={{color: '#008000'}}>getPageSize</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Returns the number of records per page.

##### Return

( _int_ )

The number of records per page.

---

## isUseGroup

---

#### <span style={{color: '#008000'}}>isUseGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Description

Checks if the query grouping is applied when counting the total records.

##### Return

( _boolean_ )

True if the grouping is applied to the count.

---

## offset

---

#### <span style={{color: '#008000'}}>offset</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Calculates and returns the record offset based on the page and the number of records per page.

##### Return

( _int_ )

The number of records skipped before the start of the page.

---

#### <span style={{color: '#008000'}}>offset</span>(<span style={{color: '#FF8000'}}>offset</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the record offset.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **offset** | _int_ | The number of records to skip before the start of the page. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## page

---

#### <span style={{color: '#008000'}}>page</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Returns the current page number.

##### Return

( _int_ )

The page number.

---

#### <span style={{color: '#008000'}}>page</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the page number.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **page** | _int_ | The page number. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## setDistinct

---

#### <span style={{color: '#008000'}}>setDistinct</span>(<span style={{color: '#FF8000'}}>distinct</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>string</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the column or expression used in the distinct count of the total records.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **distinct** | _string_ | The column or expression used in the distinct count of the total records. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## setOffset

---

#### <span style={{color: '#008000'}}>setOffset</span>(<span style={{color: '#FF8000'}}>offset</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the record offset.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **offset** | _int_ | The number of records to skip before the start of the page. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## setPage

---

#### <span style={{color: '#008000'}}>setPage</span>(<span style={{color: '#FF8000'}}>page</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the page number.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **page** | _int_ | The page number. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## setPageSize

---

#### <span style={{color: '#008000'}}>setPageSize</span>(<span style={{color: '#FF8000'}}>pageSize</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the number of records per page.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **pageSize** | _int_ | The number of records per page. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## setUseGroup

---

#### <span style={{color: '#008000'}}>setUseGroup</span>(<span style={{color: '#FF8000'}}>useGroup</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines whether the query grouping should be applied when counting the total records.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **useGroup** | _boolean_ | Indicates whether the query grouping should be applied when counting the total records. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## size

---

#### <span style={{color: '#008000'}}>size</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>
##### Description

Returns the number of records per page.

##### Return

( _int_ )

The number of records per page.

---

#### <span style={{color: '#008000'}}>size</span>(<span style={{color: '#FF8000'}}>pageSize</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>int</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines the number of records per page.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **pageSize** | _int_ | The number of records per page. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

## useGroup

---

#### <span style={{color: '#008000'}}>useGroup</span>() : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>
##### Description

Checks if the query grouping is applied when counting the total records.

##### Return

( _boolean_ )

True if the grouping is applied to the count.

---

#### <span style={{color: '#008000'}}>useGroup</span>(<span style={{color: '#FF8000'}}>useGroup</span>: <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>boolean</span>) : <span style={{fontWeight: 'normal', fontStyle: 'italic'}}>[DBFormPagination](/docs/library/objects/DBFormPagination)</span>
##### Description

Defines whether the query grouping should be applied when counting the total records.

##### Attributes

| NAME | TYPE | DESCRIPTION |
|---|---|---|
| **useGroup** | _boolean_ | Indicates whether the query grouping should be applied when counting the total records. |

##### Return

( _[DBFormPagination](/docs/library/objects/DBFormPagination)_ )

Current Pagination object.

---

