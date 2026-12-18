---
id: custom-urls
title: URL-uri și hosturi personalizate
sidebar_label: URL-uri și hosturi personalizate
---

## Introducere

Netuno permite modificarea adreselor implicite, de exemplu:

- Adresa interfeței de administrare, `admin`.
- Adresa fișierelor publice, cum ar fi imaginile, CSS și JS, `public`.
- Adresa serviciilor API-ului REST, `services`.
- Adresa endpoint-ului protocolului MCP, `mcp`.

## URL-uri

Navigați în aplicația pe care o dezvoltați până la fișierul de configurare a mediului. În acest exemplu, vom folosi fișierul de mediu de dezvoltare situat la:

- 📂 `config/_development.json`

Verificați dacă configurația URL nu există deja; dacă nu există, adăugați la sfârșitul fișierului de configurare (în format JSON) parametrii de configurare a URL-ului, de exemplu:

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

Definește prefixul adresei URL a interfeței de administrare; valoarea implicită este doar `/`.

#### public

Definește prefixul adresei URL al fișierelor statice publice, cum ar fi imaginile, stilurile CSS și codul JavaScript; valoarea implicită este `/public`.

#### services

Definește adresa URL inițială a serviciilor web ale API-ului REST; valoarea implicită este `/services`.

#### mcp

Definește adresa URL inițială a endpoint-ului web al protocolului MCP; valoarea implicită este `/mcp`.

## Hosturi

Navigați în aplicația pe care o dezvoltați până la fișierul de configurare a mediului. În acest exemplu, vom folosi fișierul de mediu de dezvoltare situat la:

- 📂 `config/_development.json`

Verificați dacă configurația Host (domenii) nu există deja; dacă nu există, adăugați la sfârșitul fișierului de configurare (în format JSON) parametrii de configurare Host, de exemplu:

- Dacă există doar un host, folosiți un șir de caractere ca valoare:

```json
{
    ...
    "host": "proiectul-meu.com",
    ...
}
```

- Dacă aveți mai multe hosturi, folosiți un array de șiruri de caractere ca valoare:

```json
{
    ...
    "host": [
        "proiectul-meu.com",
        "www.proiectul-meu.com"
    ],
    ...
}
```

Astfel se definesc hosturile/domeniile globale ale aplicației; orice cerere cu unul dintre aceste hosturi care ajunge la Netuno va fi procesată de aplicație.

De asemenea, puteți defini hosturi/domenii specifice pentru fiecare tip de server de servicii globale pe care Netuno îl oferă, de exemplu:

```json
{
    ...
    "host": {
        "admin": "admin.proiectul-meu.com",
        "services": ["api.proiectul-meu.com", "services.proiectul-meu.com"],
        "mcp": "mcp.proiectul-meu.com"
    },
    ...
}
```

Dacă există doar un host/domeniu, folosiți valoarea de tip șir de caractere; dacă există mai multe hosturi/domenii, folosiți un array de șiruri de caractere; ambele sunt acceptate.

#### admin

Definește adresa de domeniu sau host a adresei interfeței de administrare.

#### services

Definește adresa de domeniu sau host a adresei serviciilor web ale API-ului REST.

#### mcp

Definește adresa de domeniu sau host a adresei endpoint-ului protocolului MCP.

## Concluzie

Personalizarea URL-urilor este importantă, atât pentru a le face mai intuitive, cât și pentru a le putea face mai complexe și a crește securitatea.

Iar asocierea aplicației cu hosturi sau domenii specifice permite îmbunătățirea gestionării acceselor și a disponibilității.

De exemplu, la adresa de administrare se poate adăuga un prefix cu o secvență de caractere aleatorii; astfel, doar cine o știe pe de rost va accesa adresa de acces, ceea ce îngreunează accesul și evită atacurile.