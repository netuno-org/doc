---
id: custom-urls
title: Benutzerdefinierte URLs und Hosts
sidebar_label: Benutzerdefinierte URLs und Hosts
---

## Einleitung

Netuno ermöglicht es, die Standardadressen zu ändern, zum Beispiel:

- Die Adresse der Administrationsoberfläche, `admin`.
- Die Adresse öffentlicher Dateien wie Bilder, CSS und JS, `public`.
- Die Adresse der Dienste der REST-API, `services`.
- Die Adresse des Endpunkts des MCP-Protokolls, `mcp`.

## URLs

Navigieren Sie innerhalb der Anwendung, die Sie entwickeln, zur Umgebungskonfigurationsdatei. In diesem Beispiel verwenden wir die lokale Entwicklungsumgebungsdatei unter:

- 📂 `config/_development.json`

Prüfen Sie, ob die URL-Konfiguration bereits vorhanden ist; falls nicht, fügen Sie am Ende der Konfigurationsdatei (im JSON-Format) die URL-Konfigurationsparameter hinzu, zum Beispiel:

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

Definiert das Präfix der URL-Adresse der Administrationsoberfläche; der Standard ist nur `/`.

#### public

Definiert das Präfix der URL-Adresse der statischen Dateien, die öffentlich sind, wie Bilder, CSS-Stile und JavaScript-Code; der Standard ist `/public`.

#### services

Definiert die Start-URL-Adresse der Webdienste der REST-API; der Standard ist `/services`.

#### mcp

Definiert die Start-URL-Adresse des Web-Endpunkts des MCP-Protokolls; der Standard ist `/mcp`.

## Hosts

Navigieren Sie innerhalb der Anwendung, die Sie entwickeln, zur Umgebungskonfigurationsdatei. In diesem Beispiel verwenden wir die lokale Entwicklungsumgebungsdatei unter:

- 📂 `config/_development.json`

Prüfen Sie, ob die Host-Konfiguration (Domänen) bereits vorhanden ist; falls nicht, fügen Sie am Ende der Konfigurationsdatei (im JSON-Format) die Host-Konfigurationsparameter hinzu, zum Beispiel:

- Wenn es nur ein Host ist, verwenden Sie einen String als Wert:

```json
{
    ...
    "host": "mein-projekt.com",
    ...
}
```

- Wenn es mehrere Hosts sind, verwenden Sie ein Array aus Strings als Wert:

```json
{
    ...
    "host": [
        "mein-projekt.com",
        "www.mein-projekt.com"
    ],
    ...
}
```

Auf diese Weise werden die globalen Hosts/Domänen der Anwendung definiert; jede Anfrage mit einem dieser Hosts, die bei Netuno eingeht, wird von der Anwendung verarbeitet.

Sie können auch spezifische Hosts/Domänen für jeden Typ von Server globaler Dienste definieren, den Netuno bereitstellt, zum Beispiel:

```json
{
    ...
    "host": {
        "admin": "admin.mein-projekt.com",
        "services": ["api.mein-projekt.com", "services.mein-projekt.com"],
        "mcp": "mcp.mein-projekt.com"
    },
    ...
}
```

Wenn es nur ein Host/eine Domäne ist, verwenden Sie einen Wert vom Typ String; wenn es mehrere Hosts/Domänen sind, verwenden Sie ein Array mit Strings; beides wird unterstützt.

#### admin

Definiert die Domäne oder den Host für die Adresse der Administrationsoberfläche.

#### services

Definiert die Domäne oder den Host für die Adresse der Webdienste der REST-API.

#### mcp

Definiert die Domäne oder den Host für die Adresse des Endpunkts des MCP-Protokolls.

## Fazit

Die Anpassung der URLs ist wichtig, sowohl um sie intuitiver zu machen als auch um sie komplexer zu gestalten und die Sicherheit zu erhöhen.

Und die Verknüpfung der Anwendung mit spezifischen Hosts oder Domänen ermöglicht eine bessere Verwaltung der Zugriffe und der Bereitstellung

Zum Beispiel kann bei der Administrationsadresse ein Präfix mit einer zufälligen Zeichenfolge verwendet werden; so kann nur jemand, der sie auswendig kennt, auf die Zugriffsadresse zugreifen, was den Zugriff erschwert und Angriffe verhindert.