---
sidebar_position: 10
id: translations
title: Übersetzungen
sidebar_label: Übersetzungen
---

Wie man die festen Texte der Website-Oberfläche übersetzt.

## Einführung

**Wörterbücher** ist das System zur Übersetzung der festen Texte der Website-Oberfläche — Beschriftungen, Nachrichten, Schaltflächentexte — Dinge, die kein Seiteninhalt sind, sondern Text, der im Code „eingebettet“ ist und dennoch in jeder Sprache vorhanden sein muss.

Es umfasst zwei Formulare im Backoffice:

- **Eintrag** (`translation_entry`)
- **Wörterbuch** (`translation`)

## Eintrag

Definiert einen Übersetzungs-„Schlüssel“ — **Code** (`code`, wird im Code verwendet, um den Wert abzurufen) und **Beschreibung**. Z. B.: ein Eintrag `kontaktformular-erfolg`, der für die Erfolgsmeldung des Kontaktformulars verwendet wird (genau dieser erscheint im [`ContactForm`](/docs/academy/cluar/components/functionality) der Funktionalität).

## Wörterbuch

Es ist der **übersetzte Wert** eines Eintrags für eine bestimmte **Sprache** (`language_id`) — Feld **Wert** (`value`, akzeptiert HTML).

:::info Kein generischer Wert/keine Sprache
Anders als bei den [Einstellungen](/docs/academy/cluar/settings) hat das Wörterbuch **keinen** sprachlosen Fallback-Mechanismus — jeder Eintrag benötigt einen explizit definierten Wert für jede Sprache, in der er verwendet wird. Fehlt die Übersetzung in einer Sprache, erscheint der Text des Eintrags selbst (z. B.: `kontaktformular-erfolg`), kein generischer Wert.
:::

## Programmatisch

Die Klasse `website/src/common/Cluar.js` stellt Funktionen zum Lesen von Wörterbucheinträgen bereit, die alle den Code des Eintrags als Ergebnis zurückgeben, wenn keine Übersetzung vorhanden ist (nützlich, um fehlende Übersetzungen zu bemerken):

- `Cluar.translation(eintrag)` — ruft den übersetzten Wert in der aktuellen Sprache ab, wie er gespeichert wurde (kann HTML enthalten).
- `Cluar.plainTranslation(eintrag)` — dasselbe, entfernt aber `<p>`- und `<br>`-Tags. Sie wird am häufigsten für Oberflächenbeschriftungen verwendet (Schaltflächen, Formularfelder, Benachrichtigungen).
- `Cluar.plainTitle(eintrag)` — dasselbe, entfernt aber nur `<p>`-Tags.
- `Cluar.plainHTML(eintrag)` — entfernt alle HTML-Tags.
- `Cluar.translationNoParagraph(eintrag)` — entfernt nur `<p>`-Tags (entspricht `plainTitle`).

## Nächster Schritt

Erkunde die [Templates](/docs/academy/cluar/templates).