---
sidebar_position: 10
id: translations
title: Übersetzungen
sidebar_label: Übersetzungen
---

Wie die festen Texte der Website-Oberfläche übersetzt werden.

## Einführung

**Wörterbücher** ist das System für die Übersetzung fester Texte der Website-Oberfläche — Beschriftungen, Meldungen, Schaltflächentexte — Dinge, die kein Seiteninhalt sind, sondern „eingebetteter“ Text im Code, der dennoch in jeder Sprache vorhanden sein muss.

Es umfasst zwei Formulare im Backoffice:

- **Eintrag** (`translation_entry`)
- **Wörterbuch** (`translation`)

## Eintrag

Definiert einen Übersetzungsschlüssel — **Code** (`code`, im Code verwendet, um den Wert abzurufen) und **Beschreibung**. Z. B. ein Eintrag `kontaktformular-erfolg`, der für die Erfolgsmeldung des Kontaktformulars verwendet wird (genau dieser erscheint im [`ContactForm`](/docs/academy/cluar/components/functionality) der Funktionalität).

## Wörterbuch

Es ist der **übersetzte Wert** eines Eintrags für eine bestimmte **Sprache** (`language_id`) — Feld **Wert** (`value`, akzeptiert HTML).

:::info Kein generischer Wert/ohne Sprache
Im Gegensatz zu den [Einstellungen](/docs/academy/cluar/settings) **hat** das Wörterbuch **keinen** sprachunabhängigen Fallback-Mechanismus — jeder Eintrag benötigt einen explizit definierten Wert für jede Sprache, in der er verwendet wird. Fehlt die Übersetzung in einer Sprache, erscheint der Code des Eintrags selbst (z. B. `kontaktformular-erfolg`) und kein generischer Wert.
:::

## Programmatisch

Die Klasse `website/src/common/Cluar.js` stellt Funktionen zum Lesen von Wörterbucheinträgen bereit; alle geben den Code des Eintrags als Ergebnis zurück, wenn keine Übersetzung vorhanden ist (nützlich, um fehlende Übersetzungen zu erkennen):

- `Cluar.translation(eintrag)` — ruft den übersetzten Wert in der aktuellen Sprache ab, wie er gespeichert wurde (kann HTML enthalten).
- `Cluar.plainTranslation(eintrag)` — gleich, entfernt aber Tags `<p>` und `<br>`. Sie wird am häufigsten für Oberflächenbeschriftungen (Schaltflächen, Formularfelder, Benachrichtigungen) verwendet.
- `Cluar.plainTitle(eintrag)` — gleich, entfernt aber nur Tags `<p>`.
- `Cluar.plainHTML(eintrag)` — entfernt alle HTML-Tags.
- `Cluar.translationNoParagraph(eintrag)` — entfernt nur Tags `<p>` (entspricht `plainTitle`).

## Nächster Schritt

Entdecke die [Templates](/docs/academy/cluar/templates).