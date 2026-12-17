---
id: duckdb
title: DuckDB
sidebar_label: DuckDB
---

## Introducción

DuckDB es una base de datos SQL analítica (OLAP) de código abierto, diseñada para ejecutarse embebida en la aplicación sin un servidor independiente. A menudo se describe como el "SQLite para análisis", ya que combina la sencillez de despliegue de SQLite con un motor de ejecución columnar y vectorizado, extremadamente rápido para consultas complejas.

Sus principales ventajas son:

1. Uso rápido y sencillo sin necesidad de instalación ni configuración.
2. Alto rendimiento con arquitectura columnar y motor de ejecución vectorizado.
3. Permite consultar directamente archivos Parquet, CSV y JSON usando SQL, sin necesidad de preprocesamiento.
4. Portabilidad para la integración directa y rápida de archivos de la base de datos transferidos entre servidores.
5. Puede tener toda la base de datos únicamente en memoria para el procesamiento rápido de datos temporales.

## Configuración

Netuno admite el uso de DuckDB como base de datos principal.

Para usar DuckDB debe especificarse el motor de la base de datos en la configuración de la aplicación, mediante la parametrización
`engine`, como `duckdb` o simplemente `duck`.

### Archivos

Vea el ejemplo de cómo configurar DuckDB en la aplicación:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mibd"
    }
  },
  ...
```

Los archivos de la base de datos se colocarán dentro de la carpeta `dbs` dentro de la aplicación.

Puede utilizar otra carpeta para la base de datos mediante la parametrización de `path`:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "name": "mibd",
      "path": "/opt/dbs"
    }
  },
  ...
```

Los archivos de la base de datos se crean dentro de la carpeta especificada por `path`.

Si no se parametriza `name`, entonces el path contiene la ruta completa, incluido el nombre de la base de datos,
por ejemplo:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "path": "/opt/dbs/mibd"
    }
  },
  ...
```

Como alternativa, puede configurarse con la URL de JDBC; de esta forma, es necesario especificar la ubicación exacta donde se colocarán los archivos de la base de datos:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "url": "jdbc:duckdb:/opt/mibd",
    }
  },
  ...
```

### Memoria

Para una base de datos únicamente en memoria:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duck",
      "name": "mibd",
      "memory": true
    }
  },
  ...
```

Así, no se utilizará ningún archivo en disco.  

Como alternativa, puede configurarse con la URL de JDBC:

```json title="config/_AMBIENTE.json"
  ...
  "db": {
    "default":  {
      "engine": "duckdb",
      "url": "jdbc:duckdb:memory:mibd",
    }
  },
  ...
```

## Conclusión

En resumen, DuckDB es una herramienta potente para realizar análisis de datos localmente. No sustituye a un servidor de base de datos robusto, pero hace que el análisis local sea mucho más ágil y económico.

Debe evitarse DuckDB:

1. Cuando varias aplicaciones utilizan la misma base de datos.
2. Por escalabilidad, porque no permite el procesamiento distribuido en varios servidores.
3. En altas tasas de escritura continua, pues no está optimizado para la inserción masiva de datos.

Para realizar consultas masivas localmente con alta velocidad, DuckDB es una excelente opción y su integración en la plataforma Netuno es muy sencilla y versátil.