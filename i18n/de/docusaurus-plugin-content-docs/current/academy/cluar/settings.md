---
sidebar_position: 9
id: settings
title: Einstellungen
sidebar_label: Einstellungen
---

Das System für Schlüssel/Wert-Parameter, das vom Inhaltseditor verwaltet wird, ohne dass Code erforderlich ist.

## Einführung

**Einstellungen** ist ein System für Schlüssel/Wert-Parameter, die im Backoffice vom Inhaltseditor verwaltet werden – gedacht für Website-Werte, die sich häufig ändern oder je nach Sprache variieren (z. B. Telefonnummer, Adresse, Links zu sozialen Netzwerken, ein Logo-Bild), ohne dass Code geändert werden muss.

Es umfasst drei Formulare im Backoffice:

- **Typ** (`configuration_parameter_type`)
- **Parameter** (`configuration_parameter`)
- **Konfiguration** (`configuration`)

## Typ

Definiert, welche Art von Wert ein Parameter akzeptiert. Hat nur **Code** (`code`) und **Name** (`name`). Diese sind standardmäßig bereits angelegt:

| Code | Name |
|---|---|
| `boolean` | Boolesch |
| `number` | Zahl |
| `image` | Bild |
| `color` | Farbe |
| `text` | Text |
| `html` | HTML |

## Parameter

Definiert einen Konfigurations-"Schlüssel" – **Code** (`code`, wird im Code verwendet, um den Wert abzurufen), **Beschreibung** und den **Typ** (welcher der oben genannten Typen). Z. B. ein Parameter `telefon-nummer` vom Typ Text.

## Konfiguration

Ist der **Wert** eines Parameters für eine bestimmte **Sprache** – **Wert** (`value`, Text) oder **Bild** (`value_img`), abhängig vom Typ des Parameters.

### Werte ohne Sprache (generischer Fallback)

Wenn das Feld **Sprache** einer Konfiguration leer bleibt, wird dieser Wert als **Fallback für alle Sprachen** verwendet, für die kein eigener Wert für diesen Parameter definiert ist. Dadurch muss derselbe Wert (z. B. eine Telefonnummer, die in allen Sprachen gleich ist) nicht für jede Sprache separat dupliziert werden – er wird nur einmal ohne zugeordnete Sprache definiert, und ein sprachspezifischer Wert wird nur dort definiert, wo er tatsächlich abweicht.

## Programmatisch

Die Klasse `website/src/common/Cluar.js` stellt Funktionen zum Lesen von Einstellungen bereit:

- `Cluar.configuration(parameter)` – ruft den Wert eines Parameters in der aktuellen Sprache ab; wenn für diese Sprache kein Wert vorhanden ist, wird der sprachlose Wert (Fallback) verwendet; wenn keiner der beiden vorhanden ist, wird der Name des Parameters selbst zurückgegeben (nützlich, um schnell eine fehlende Konfiguration zu bemerken).
- `Cluar.configurationNumber(parameter)` – gleich, aber konvertiert den Wert in eine Zahl (0, wenn nicht numerisch).
- `Cluar.configurationMultilines(parameter)` – gleich, aber konvertiert Zeilenumbrüche in `<br>`.

## Nächster Schritt

Entdecke die [Übersetzungen](/docs/academy/cluar/translations).