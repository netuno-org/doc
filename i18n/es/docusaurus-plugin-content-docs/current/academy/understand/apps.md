---
sidebar_position: 2
id: apps
title: Aplicaciones
---

Netuno es un servidor de múltiples aplicaciones que distribuye el acceso a las aplicaciones a través de dominios y subdominios.

Múltiples aplicaciones web que pueden ser tanto públicas como privadas, ya que Netuno realiza la construcción de backoffices. Por norma general, las aplicaciones siempre tienen un acceso privado, pero la interfaz pública es opcional.

Al desarrollar múltiples aplicaciones en Netuno, estas pueden estar desacopladas o incluso acopladas a nivel de base de datos.

Esto quiere decir que podemos compartir la misma base de datos entre múltiples aplicaciones o tener bases de datos separadas para cada aplicación.

## Carpeta de las Aplicaciones

Las aplicaciones se encuentran dentro de la carpeta `apps` en la raíz de Netuno.

Es donde se encuentran todas las aplicaciones que Netuno puede utilizar.

Cuando creamos una nueva aplicación con el comando:

- `./netuno app`

Se crea una carpeta con el nombre de la aplicación dentro de la carpeta `apps` para contener toda la estructura de la aplicación.

Cuando es necesario utilizar una aplicación ya existente, como una aplicación disponible en GIT, se debe clonar dentro de la carpeta `apps`.

## Aplicaciones Externas

Netuno permite tener aplicaciones fuera de la carpeta `apps`.

Para configurar una aplicación externa se debe crear el archivo `nombre-aplicacion.json` dentro de la carpeta `apps`.

En este archivo JSON debe contener un objeto con la clave `home` y con la ruta de la carpeta donde se encuentra la aplicación externa.

> Puede ser tanto una ruta absoluta como relativa; normalmente cualquier forma de definir la ruta funciona, siempre que la ruta sea correcta.

Ejemplo con la ruta completa:

```json title="apps/mi_app.json"
{
  "home": "/home/usuario/proyectos/mi_app"
}
```

Ejemplo con la ruta relativa a partir de la carpeta `apps`:

```json title="apps/cluar.json"
{
  "home": "../../../Desarrollo/cluar"
}
```

Ejemplo con un atajo especial en la ruta, relativo a la carpeta raíz del usuario:

```json title="apps/mi_aplicacion.json"
{
  "home": "~/Proyectos/MiAplicacion"
}
```

En el archivo JSON es posible sobrescribir cualquier configuración de la aplicación; añada en el objeto JSON la configuración de la aplicación que desea cambiar.

## Dirección de la Aplicación

Netuno realiza de forma automática la distribución del acceso a las aplicaciones a través del dominio y subdominio.

Cuando llega una petición a Netuno, el dominio se procesa de la siguiente forma:

- `http://`**mi-app-subdominio**`.mi-dominio.org/`

Netuno comprueba hasta el primer punto si existe una aplicación con este nombre.

> Teniendo en cuenta que el carácter `-` (guion) en el subdominio se sustituye automáticamente por `_` (guion bajo) para el nombre de la aplicación.
> 
> Porque el `-` (guion) no es un carácter válido en el nombre de la aplicación y el `_` (guion bajo) no es un carácter válido en el dominio.
> 
> Por tanto, esta adaptación se hace automáticamente de forma interna en Netuno.

Si existe una aplicación con este nombre, será esta la aplicación que reciba la petición.

En caso de que no exista ninguna aplicación con este nombre, la petición se entregará a la aplicación predeterminada (_default_).

Esta resolución de dominios también funciona cuando es un sub-subdominio, por ejemplo:

- `http://`**mi-app-sub-subdominio**`.subdominio.mi-dominio.org/`

Es decir, hasta el primer punto se define cuál será la aplicación que recibirá la petición para ser procesada.

Y Netuno también permite definir una dirección exacta con dominio para la aplicación; basta con definir cuál será la dirección exacta en la que funcionará la aplicación.

Con la configuración de `host` y de `url` en las aplicaciones es posible personalizar las direcciones; vea más sobre esto en:

- [Personalizar URLs](/docs/academy/server/custom-urls)

> Utilizar la forma automática para procesar dominios permite el funcionamiento de las aplicaciones en la gran mayoría de los casos; si aun así hay situaciones que necesiten una dirección completamente diferente y específica para el funcionamiento de la aplicación, entonces es necesario definirla en su configuración.

## Aplicaciones Desacopladas en múltiples Bases de Datos

Cuando se trata de aplicaciones con ámbitos completamente distintos, no tendrá sentido que compartan la misma base de datos.

Imagine que tiene una aplicación para el envío de Newsletter, otra para gestionar Libros y otra para gestionar las Entregas, y que ninguna necesita información almacenada en otra aplicación; estas son completamente independientes.

Así, no hay razón para que compartan la misma base de datos, sino que cada una tenga su propia base de datos:

![Aplicaciones desacopladas.](/docs/assets/business/apps-db-pt-desacopladas.svg "Aplicaciones desacopladas.")

De esta forma, ninguna aplicación conoce la información almacenada en las otras aplicaciones y todo su funcionamiento es independiente de las otras aplicaciones existentes.

## Aplicaciones Acopladas en la misma Base de Datos

Cuando trabajamos con aplicaciones que necesitan compartir información y puede haber un gran volumen de datos, compartir la base de datos es la solución más viable a nivel de rendimiento, pero no es la mejor solución a nivel de seguridad e integridad de los datos.

Así, por cuestiones de seguridad e integridad, normalmente se crean grandes aplicaciones web donde todo está centralizado en una aplicación compleja que utiliza su base de datos exclusiva; si la aplicación necesita datos externos, entonces puede integrarse con otras bases de datos y servicios web si es necesario.

En este caso, Netuno ya proporciona todos los medios para el desarrollo de este tipo de aplicaciones, pero también ofrece una buena solución para aplicaciones con base de datos compartida.

Siendo el principal problema la seguridad e integridad de los datos, con Netuno, cuando varias aplicaciones utilizan la misma base de datos, estas quedan automáticamente limitadas a sus tablas, que están relacionadas con sus formularios.

Permite compartir el formulario y, por consiguiente, su tabla con las otras aplicaciones que están acopladas en la base de datos.

Imagine el escenario en el que tiene una aplicación para la gestión de clientes, otra para la gestión de proveedores y otra para la facturación; esto es porque tendrá tanto facturas de proveedores pendientes de pago como de clientes pendientes de cobro.

La aplicación de clientes no debe compartir datos con la aplicación de proveedores; son aplicaciones distintas.

Pero la aplicación de facturación necesita integrarse con ambas aplicaciones para obtener los datos de la aplicación de clientes y de proveedores, y así poder relacionar las facturas y gestionar cobros y pagos en las diversas situaciones.

![Aplicaciones Acopladas.](/docs/assets/business/apps-db-pt-acopladas.svg "Aplicaciones Acopladas.")

Para garantizar que las aplicaciones no interfieran en datos sensibles unas de otras, se recomienda también utilizar accesos a la base de datos distintos para cada aplicación, y se pueden controlar además, a través de la base de datos, sus accesos a las tablas para garantizar que no haya interferencias no deseadas.

Por lo demás, Netuno realiza el control para separar lo que pertenece a una aplicación o a otra e incluso lo que se comparte entre ellas.