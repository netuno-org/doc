---
sidebar_position: 9
id: settings
title: Einstellungen
sidebar_label: Einstellungen
---

Das vom Inhaltseditor verwaltete Schlüssel/Wert-Parametersystem, ohne dass Code benötigt wird.

## Einführung

**Einstellungen** ist ein Schlüssel/Wert-Parametersystem, das vom Inhaltseditor im Backoffice verwaltet wird – gedacht für Website-Werte, die sich häufig ändern oder je nach Sprache variieren (z. B.: Telefonnummer, Adresse, Links zu sozialen Netzwerken, ein Logobild), ohne dass Code geändert werden muss.

Es umfasst drei Formulare im Backoffice:

- **Typ** (`configuration_parameter_type`)
- **Parameter** (`configuration_parameter`)
- **Konfiguration** (`configuration`)

## Typ

Definiert, welchen Werttyp ein Parameter akzeptiert. Es hat nur **Code** (`code`) und **Name** (`name`). Folgende sind standardmäßig bereits angelegt:

| Code | Name |
|---|---|
| `boolean` | Boolesch |
| `number` | Zahl |
| `image` | Bild |
| `color` | Farbe |
| `text` | Text |
| `html` | HTML |

## Parameter

Definiert einen Konfigurationsschlüssel – **Code** (`code`, im Code verwendet, um den Wert abzurufen), **Beschreibung** und den **Typ** (welcher der oben genannten Typen). Z. B.: ein Parameter `telefonnummer` vom Typ Text.

## Konfiguration

Es ist der **Wert** eines Parameters für eine bestimmte **Sprache** – **Wert** (`value`, Text) oder **Bild** (`value_img`), abhängig vom Typ des Parameters.

### Werte ohne Sprache (allgemeiner Fallback)

Wenn das Feld **Sprache** einer Konfiguration leer bleibt, wird dieser Wert als **Fallback für alle Sprachen** verwendet, die keinen eigenen Wert für diesen Parameter definiert haben. Dadurch muss derselbe Wert (z. B.: eine Telefonnummer, die in allen Sprachen gleich ist) nicht für jede Sprache separat dupliziert werden – er wird nur einmal ohne zugeordnete Sprache definiert, und ein spezifischer Wert pro Sprache wird nur dort definiert, wo er tatsächlich unterschiedlich ist.

## Programmatisch

Die Klasse `website/src/common/Cluar.js` bietet Funktionen zum Lesen von Konfigurationen:

- `Cluar.configuration(parameter)` — ermittelt den Wert eines Parameters in der aktuellen Sprache; wenn es keinen Wert für diese Sprache gibt, wird der Wert ohne Sprache (Fallback) verwendet; wenn keiner der beiden existiert, wird der Parametername selbst zurückgegeben (nützlich, um schnell eine fehlende Konfiguration zu bemerken).
- `Cluar.configurationNumber(parameter)` — gleich, aber konvertiert den Wert in eine Zahl (0, wenn er nicht numerisch ist).
- `Cluar.configurationMultilines(parameter)` — gleich, aber konvertiert Zeilenumbrüche in `<br>`.

## Nächster Schritt

Entdecke die [Übersetzungen](/docs/academy/cluar/translations).