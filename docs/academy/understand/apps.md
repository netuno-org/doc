---
sidebar_position: 2
id: apps
title: Apps
---

Netuno is a multi-application server that distributes access to applications through domains and subdomains.

Multiple web applications can be either public or private, as Netuno builds backoffices. Therefore, by default, applications always have private access, but the public interface is optional.

When developing multiple applications in Netuno, they can be either decoupled or coupled at the database level.

This means we can share the same database across multiple applications or have separate databases for each application.

## Applications Folder

Applications are located inside the `apps` folder at the root of Netuno.

This is where all applications that Netuno can use are located.

When we create a new application with the command:

- `./netuno app`

A folder with the application name is created inside the `apps` folder to contain the entire application structure.

When it is necessary to use an existing application, such as an application available on GIT, it should be cloned into the `apps` folder.

## External Applications

Netuno allows applications to be located outside the `apps` folder.

To configure an external application, create the file `application-name.json` inside the `apps` folder.

This JSON file must contain an object with the `home` key and the path to the folder where the external application is located.

> It can be an absolute or relative path; normally any way of defining the path works, as long as the path is correct.

Example with the full path:

```json title="apps/my_app.json"
{
  "home": "/home/user/projects/my_app"
}
```

Example with the path relative to the `apps` folder:

```json title="apps/cluar.json"
{
  "home": "../../../Development/cluar"
}
```

Example with a special shortcut in the path, relative to the user's home folder:

```json title="apps/my_app.json"
{
  "home": "~/Projects/MyApp"
}
```

In the JSON file, it is possible to override any application configuration; add the application configuration you want to change to the JSON object.

## Application Address

Netuno automatically distributes access to applications through the domain and subdomain.

When a request arrives at Netuno, the domain is processed as follows:

- `http://`**my-app-subdomain**`.my-domain.org/`

Netuno checks up to the first dot whether an application with this name exists.

> The `-` (hyphen) character in the subdomain is automatically replaced with `_` (underscore) for the application name.
>
> This is because `-` (hyphen) is not a valid character in the application name, and `_` (underscore) is not a valid character in the domain.
>
> This adaptation is therefore performed automatically internally in Netuno.

If an application with this name exists, then it will be the application that receives the request.

If no application with this name exists, then the request will be delivered to the default application (_default_).

This domain resolution also works for a sub-subdomain, for example:

- `http://`**my-app-sub-subdomain**`.subdomain.my-domain.org/`

In other words, up to the first dot it is defined which application will receive the request to be processed.

Netuno also allows defining an exact domain address for the application; just define the exact address at which the application will run.

With the `host` and `url` configuration in applications, it is possible to customize addresses; see more at:

- [Customize URLs](/docs/academy/server/custom-urls)

> Using automatic domain processing allows applications to work in the vast majority of cases; if there are still situations requiring a completely different, specific address for the application to work, then it must be defined in its configuration.

## Decoupled Applications Across Multiple Databases

When dealing with applications with completely distinct scopes, it makes no sense for them to share the same database.

Imagine you have an application for sending newsletters, another for managing books, and another for managing deliveries, none of which needs information stored in another application; these are completely independent.

Thus, there is no reason for them to share the same database; instead, each should have its own database:

![Decoupled applications.](/docs/assets/business/apps-db-pt-desacopladas.svg "Decoupled applications.")

This way, no application knows the information stored in the other applications, and all of its operation is independent of the other existing applications.

## Coupled Applications in the Same Database

When working with applications that need to share information and there may be a large volume of data, sharing the database is the most viable solution in terms of performance, but it is not the best solution in terms of security and data integrity.

Thus, for security and integrity reasons, large web applications are usually created where everything is centralized in a complex application that uses its own exclusive database; if the application needs external data, it can integrate with other databases and web services if necessary.

In this case, Netuno already provides all the means for developing this type of application, but it also offers a good solution for applications with a shared database.

Since the main problem is security and data integrity, with Netuno when several applications use the same database, they are automatically limited to their tables that are related to their forms.

It allows sharing the form and consequently its table with other applications coupled to the database.

Imagine the scenario where you have an application for customer management, another for supplier management, and another for invoicing; this is because you will have both supplier invoices to pay and customer invoices to receive.

The customer application should not share data with the supplier application; they are distinct applications.

But the invoicing application needs to integrate with both applications to obtain data from the customer and supplier applications so it can relate invoices and manage collections and payments in various situations.

![Coupled applications.](/docs/assets/business/apps-db-pt-acopladas.svg "Coupled applications.")

To ensure that applications do not interfere with each other's sensitive data, it is also recommended to use distinct database access for each application, and table access can also be controlled via the database to ensure there is no unwanted interference.

Beyond that, Netuno performs the control to separate what belongs to one application or another and also what is shared between them.