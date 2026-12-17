---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introducere

DuckDB este o bază de date SQL analitică (OLAP) open source, proiectată să ruleze încorporată în aplicație fără 
un server separat. Este adesea descrisă drept „SQLite pentru analize”, deoarece combină simplitatea de 
implementare a SQLite cu un motor de execuție colunar și vectorizat, extrem de rapid pentru interogări complexe.

Principalele avantaje sunt:

1. Utilizare rapidă și simplă, fără necesitatea instalării și configurării.
2. Performanță ridicată cu arhitectură colunară și motor de execuție vectorizat.
3. Interoghează direct fișiere Parquet, CSV și JSON folosind SQL, fără a fi necesară preprocesarea.
4. Portabilitate pentru integrarea directă și rapidă a fișierelor bazei de date transferate între servere.
5. Poate păstra întreaga bază de date doar în memorie pentru procesarea rapidă a datelor temporare.

## Configurare

Netuno suportă utilizarea DuckDB ca bază de date principală.

Pentru a utiliza DuckDB, trebuie specificat motorul bazei de date în configurația aplicației, parametrul
`engine`, ca `duckdb` sau doar `duck`.

### Fișiere

Vedeți exemplul de configurare a DuckDB în aplicație:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "bazamea"
    }
  },
  ...
```

Fișierele bazei de date vor fi plasate în folderul `dbs` din interiorul aplicației.

Puteți utiliza un alt folder pentru baza de date prin parametrul `path`:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "bazamea",
      "path": "/opt/dbs"
    }
  },
  ...
```

Fișierele bazei de date sunt create în folderul specificat de `path`.

Dacă `name` nu este parametrizat, atunci calea conține calea completă, inclusiv numele bazei de date, 
de exemplu:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/bazamea"
    }
  },
  ...
```

Alternativ, puteți configura cu URL-ul JDBC; astfel, locul exact unde vor fi plasate fișierele bazei de date 
trebuie specificat:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/bazamea",
    }
  },
  ...
```

### Memorie

Pentru baza de date doar în memorie:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "bazamea",
      "memory": true
    }
  },
  ...
```

Astfel, nu va fi utilizat niciun fișier pe disc.  

Alternativ, puteți configura cu URL-ul JDBC:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:bazamea",
    }
  },
  ...
```

## Concluzie

În rezumat, DuckDB este un instrument puternic pentru analiza datelor la nivel local. Nu înlocuiește un 
server de bază de date robust, dar face analiza locală mult mai agilă și mai ieftină.

DuckDB trebuie evitat:

1. Când mai multe aplicații utilizează aceeași bază de date.
2. Pentru scalabilitate, deoarece nu permite procesarea distribuită pe mai multe servere.
3. La rate mari de scriere continuă, deoarece nu este optimizat pentru injectarea masivă de date.

Pentru a face interogări masive local cu viteză mare, DuckDB este o opțiune excelentă, iar integrarea sa în
platforma Netuno este foarte simplă și versatilă.