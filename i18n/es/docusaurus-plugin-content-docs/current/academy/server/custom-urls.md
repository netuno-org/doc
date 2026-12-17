---
id: custom-urls
title: URLs y hosts personalizados
sidebar_label: URLs y hosts personalizados
---

## Introducción

Netuno permite cambiar las direcciones predeterminadas, por ejemplo:

- La dirección de la interfaz de administración, `admin`.
- La dirección de archivos públicos, como imágenes, CSS y JS, `public`.
- La dirección de los servicios de la API REST, `services`.
- La dirección del endpoint del protocolo MCP, `mcp`.

## URLs

Navegue dentro de la aplicación que está desarrollando hasta el archivo de configuración de entorno. En este ejemplo, utilizaremos el archivo de entorno de desarrollo ubicado en:

- 📂 `config/_development.json`

Compruebe si ya existe la configuración de URL; si no existe, añada al final del archivo de configuración (en formato JSON) los parámetros de configuración de URL, por ejemplo:

```json
{
    ...
    "url": {
        "admin": "/admin/",
        "public": "/public/",
        "services": "/api/",
        "mcp": "/mcp/"
    },
    ...
}
```

#### admin

Define el prefijo de la dirección URL de la interfaz de administración; el valor predeterminado es simplemente `/`.

#### public

Define el prefijo de la dirección URL de los archivos estáticos que son públicos, como imágenes, hojas de estilo CSS y código JavaScript; el valor predeterminado es `/public`.

#### services

Define la dirección URL inicial de los servicios web de la API REST; el valor predeterminado es `/services`.

#### mcp

Define la dirección URL inicial del endpoint web del protocolo MCP; el valor predeterminado es `/mcp`.

## Hosts

Navegue dentro de la aplicación que está desarrollando hasta el archivo de configuración de entorno. En este ejemplo, utilizaremos el archivo de entorno de desarrollo ubicado en:

- 📂 `config/_development.json`

Compruebe si ya existe la configuración de Host (dominios); si no existe, añada al final del archivo de configuración (en formato JSON) los parámetros de configuración de Host, por ejemplo:

- Si solo hay un host, utilice una cadena como valor:

```json
{
    ...
    "host": "mi-proyecto.com",
    ...
}
```

- Si hay varios hosts, utilice un array de cadenas como valor:

```json
{
    ...
    "host": [
        "mi-proyecto.com",
        "www.mi-proyecto.com"
    ],
    ...
}
```

De esta forma se definen los hosts/dominios globales de la aplicación; cualquier petición con uno de estos hosts que llegue a Netuno será procesada por la aplicación.

También puede definir hosts/dominios específicos para cada tipo de servidor de servicios globales que proporciona Netuno, por ejemplo:

```json
{
    ...
    "host": {
        "admin": "admin.mi-proyecto.com",
        "services": ["api.mi-proyecto.com", "servicios.mi-proyecto.com"],
        "mcp": "mcp.mi-proyecto.com"
    },
    ...
}
```

Si solo hay un host/dominio, utilice un valor de tipo string; si hay varios hosts/dominios, utilice un array de strings. Ambos son compatibles.

#### admin

Define el dominio o host de la dirección de la interfaz de administración.

#### services

Define el dominio o host de la dirección de los servicios web de la API REST.

#### mcp

Define el dominio o host de la dirección del endpoint del protocolo MCP.

## Conclusión

La personalización de las URLs es importante, tanto para hacerlas más intuitivas como para poder hacerlas más complejas y aumentar la seguridad.

Y la asociación de la aplicación con hosts o dominios específicos permite mejorar la gestión de los accesos y la disponibilidad  

Por ejemplo, en la dirección de administración se puede colocar un prefijo con una secuencia de caracteres aleatorios; así, solo quien se lo sepa de memoria accederá a la dirección de acceso, lo que dificulta el acceso y evita ataques.