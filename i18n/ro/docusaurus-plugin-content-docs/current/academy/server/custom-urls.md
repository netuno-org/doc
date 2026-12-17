---
id: custom-urls
title: URL-uri personalizate și host-uri
sidebar_label: URL-uri personalizate și host-uri
---

## Introducere

Netuno permite modificarea adreselor implicite, de exemplu:

- Adresa interfeței de administrare, `admin`.
- Adresa fișierelor publice, cum ar fi imagini, CSS și JS, `public`.
- Adresa serviciilor API-ului REST, `services`.
- Adresa endpoint-ului protocolului MCP, `mcp`.

## URL-uri

Navigați în aplicația pe care o dezvoltați până la fișierul de configurare a mediului. În acest exemplu, vom folosi fișierul de mediu de dezvoltare localizat la:

- 📂 `config/_development.json`

Verificați dacă configurația URL nu există deja; dacă nu există, adăugați la sfârșitul fișierului de configurare (în format JSON) parametrii de configurare URL, de exemplu:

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

Definește prefixul adresei URL al fișierelor statice publice, cum ar fi imagini, stiluri CSS și cod JavaScript; valoarea implicită este `/public`.

#### services

Definește adresa URL inițială a serviciilor web ale API-ului REST; valoarea implicită este `/services`.

#### mcp

Definește adresa URL inițială a endpoint-ului web al protocolului MCP; valoarea implicită este `/mcp`.

## Host-uri

Navigați în aplicația pe care o dezvoltați până la fișierul de configurare a mediului. În acest exemplu, vom folosi fișierul de mediu de dezvoltare localizat la:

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

- Dacă aveți mai multe host-uri, folosiți o matrice de șiruri de caractere ca valoare:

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

Astfel se definesc host-urile/domeniile globale ale aplicației; orice cerere cu unul dintre aceste host-uri care ajunge la Netuno va fi procesată de aplicație.

De asemenea, puteți defini host-uri/domenii specifice pentru fiecare tip de server de servicii globale pe care îl oferă Netuno, de exemplu:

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

Dacă există doar un host/domeniu, folosiți valoarea de tip șir de caractere; dacă există mai multe host-uri/domenii, folosiți o matrice cu șiruri de caractere; ambele sunt acceptate.

#### admin

Definește domeniul sau host-ul pentru adresa interfeței de administrare.

#### services

Definește domeniul sau host-ul pentru adresa serviciilor web ale API-ului REST.

#### mcp

Definește domeniul sau host-ul pentru adresa endpoint-ului protocolului MCP.

## Concluzie

Personalizarea URL-urilor este importantă, atât pentru a le face mai intuitive, cât și pentru a le putea face mai complexe și pentru a crește securitatea.

Iar asocierea aplicației cu host-uri sau domenii specifice permite îmbunătățirea gestionării acceselor și a disponibilizării

De exemplu, în adresa de administrare poate fi plasat un prefix cu o secvență de caractere aleatorii; astfel, doar cine știe pe de rost va accesa adresa de acces, ceea ce îngreunează accesul și evită atacurile.