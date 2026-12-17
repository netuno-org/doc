---
id: custom-urls
title: Benutzerdefinierte URLs und Hosts
sidebar_label: Benutzerdefinierte URLs und Hosts
---

## Einführung

Netuno ermöglicht die Änderung der Standardadressen, zum Beispiel:

- Die Adresse der Administrationsoberfläche, `admin`.
- Die Adresse öffentlicher Dateien wie Bilder, CSS und JS, `public`.
- Die Adresse der REST-API-Dienste, `services`.
- Die Adresse des Endpunkts des MCP-Protokolls, `mcp`.

## URLs

Navigieren Sie innerhalb der Anwendung, die Sie entwickeln, zur Umgebungskonfigurationsdatei. In diesem Beispiel verwenden wir die Datei für die lokale Entwicklungsumgebung unter:

- 📂 `config/_development.json`

Prüfen Sie, ob die URL-Konfiguration bereits vorhanden ist. Falls nicht, fügen Sie die URL-Konfigurationsparameter am Ende der Konfigurationsdatei (im JSON-Format) hinzu, zum Beispiel:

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

Definiert das Präfix der URL-Adresse der Administrationsoberfläche; der Standardwert ist lediglich `/`.

#### public

Definiert das Präfix der URL-Adresse statischer Dateien, die öffentlich sind, wie Bilder, CSS-Stile und JavaScript-Code; der Standardwert ist `/public`.

#### services

Definiert die Anfangs-URL-Adresse der Webdienste der REST-API; der Standardwert ist `/services`.

#### mcp

Definiert die Anfangs-URL-Adresse des Web-Endpunkts des MCP-Protokolls; der Standardwert ist `/mcp`.

## Hosts

Navigieren Sie innerhalb der Anwendung, die Sie entwickeln, zur Umgebungskonfigurationsdatei. In diesem Beispiel verwenden wir die Datei für die lokale Entwicklungsumgebung unter:

- 📂 `config/_development.json`

Prüfen Sie, ob die Host-Konfiguration (Domains) bereits vorhanden ist. Falls nicht, fügen Sie die Host-Konfigurationsparameter am Ende der Konfigurationsdatei (im JSON-Format) hinzu, zum Beispiel:

- Wenn es nur einen Host gibt, verwenden Sie einen String als Wert:

```json
{
    ...
    "host": "mein-projekt.com",
    ...
}
```

- Wenn es mehrere Hosts gibt, verwenden Sie ein Array aus Strings als Wert:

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

Auf diese Weise werden die globalen Hosts/Domains der Anwendung definiert; jede Anfrage mit einem dieser Hosts, die bei Netuno eingeht, wird von der Anwendung verarbeitet.

Sie können auch spezifische Hosts/Domains für jeden Typ von globalem Dienstserver definieren, den Netuno bereitstellt, zum Beispiel:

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

Wenn es nur ein Host/Domain ist, verwenden Sie einen String-Wert; wenn es mehrere Hosts/Domains sind, verwenden Sie ein Array mit Strings. Beides wird unterstützt.

#### admin

Definiert die Domain- oder Host-Adresse der Administrationsoberfläche.

#### services

Definiert die Domain- oder Host-Adresse der Webdienste der REST-API.

#### mcp

Definiert die Domain- oder Host-Adresse des Endpunkts des MCP-Protokolls.

## Fazit

Die Anpassung der URLs ist wichtig, sowohl um sie intuitiver zu machen als auch um sie komplexer machen und die Sicherheit erhöhen zu können.

Und die Verknüpfung der Anwendung mit spezifischen Hosts oder Domains ermöglicht eine bessere Verwaltung der Zugriffe und der Bereitstellung.

Beispielsweise kann an der Administrationsadresse ein Präfix mit einer Folge zufälliger Zeichen gesetzt werden; so kann nur derjenige, der sie auswendig kennt, auf die Zugriffsadresse zugreifen. Das erschwert den Zugriff und verhindert Angriffe.