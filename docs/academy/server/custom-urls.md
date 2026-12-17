---
id: custom-urls
title: Custom URLs and Hosts
sidebar_label: Custom URLs and Hosts
---

## Introduction

Netuno allows you to change the default addresses, for example:

- The address of the administration interface, `admin`.
- The address of public files, such as images, CSS, and JS, `public`.
- The address of the REST API services, `services`.
- The address of the MCP protocol endpoint, `mcp`.

## URLs

Navigate within the application you are developing to the environment configuration file. In this example, we will use the development environment file located at:

- 📂 `config/_development.json`

Check whether the URL configuration already exists; if it does not, add the URL configuration parameters at the end of the configuration file (in JSON format), for example:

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

Defines the URL address prefix for the administration interface; the default is just `/`.

#### public

Defines the URL address prefix for public static files such as images, CSS styles, and JavaScript code; the default is `/public`.

#### services

Defines the initial URL address for the REST API web services; the default is `/services`.

#### mcp

Defines the initial URL address for the MCP protocol web endpoint; the default is `/mcp`.

## Hosts

Navigate within the application you are developing to the environment configuration file. In this example, we will use the development environment file located at:

- 📂 `config/_development.json`

Check whether the Host (Domains) configuration already exists; if it does not, add the Host configuration parameters at the end of the configuration file (in JSON format), for example:

- If there is only one host, use a string as the value:

```json
{
    ...
    "host": "my-project.com",
    ...
}
```

- If there are multiple hosts, use an array of strings as the value:

```json
{
    ...
    "host": [
        "my-project.com",
        "www.my-project.com"
    ],
    ...
}
```

This defines the application's global hosts/domains; any request with one of these hosts that arrives at Netuno will be processed by the application.

You can also define specific hosts/domains for each type of global services server that Netuno provides, for example:

```json
{
    ...
    "host": {
        "admin": "admin.my-project.com",
        "services": ["api.my-project.com", "services.my-project.com"],
        "mcp": "mcp.my-project.com"
    },
    ...
}
```

If there is only one host/domain, use a string value; if there are multiple hosts/domains, use an array of strings; both are supported.

#### admin

Defines the domain or host address for the administration interface address.

#### services

Defines the domain or host address for the REST API web services address.

#### mcp

Defines the domain or host address for the MCP protocol endpoint address.

## Conclusion

Customizing URLs is important, both to make them more intuitive and to make them more complex and increase security.

And associating the application with specific Hosts or Domains improves access management and availability.

For example, a prefix with a random sequence of characters can be added to the administration address, so only those who have memorized it will be able to access the address; this makes access harder and prevents attacks.