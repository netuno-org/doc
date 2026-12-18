---
sidebar_position: 2
id: apps
title: Anwendungen
---

Netuno ist ein Server für mehrere Anwendungen und verteilt den Zugriff auf die Anwendungen über Domains und Subdomains.

Mehrere Webanwendungen können sowohl öffentlich als auch privat sein, da Netuno die Erstellung von Backoffices übernimmt. Daher haben Anwendungen in der Regel immer einen privaten Zugriff, aber die öffentliche Schnittstelle ist optional.

Bei der Entwicklung mehrerer Anwendungen in Netuno können diese sowohl entkoppelt als auch auf Datenbankebene gekoppelt sein.

Das bedeutet, dass wir dieselbe Datenbank für mehrere Anwendungen gemeinsam nutzen oder für jede Anwendung separate Datenbanken haben können.

## Anwendungsordner

Anwendungen befinden sich im Ordner `apps` im Stammverzeichnis von Netuno.

Hier befinden sich alle Anwendungen, die Netuno verwenden kann.

Wenn wir eine neue Anwendung mit dem Befehl erstellen:

- `./netuno app`

Ein Ordner mit dem Namen der Anwendung wird im Ordner `apps` erstellt, um die gesamte Struktur der Anwendung zu enthalten.

Wenn eine bereits vorhandene Anwendung verwendet werden muss, z. B. eine auf Git verfügbare Anwendung, muss sie in den Ordner `apps` geklont werden.

## Externe Anwendungen

Netuno ermöglicht es, Anwendungen außerhalb des Ordners `apps` zu haben.

Um eine externe Anwendung zu konfigurieren, muss die Datei `anwendungsname.json` im Ordner `apps` erstellt werden.

In dieser JSON-Datei muss ein Objekt mit dem Schlüssel `home` und dem Pfad zum Ordner, in dem sich die externe Anwendung befindet, enthalten sein.

> Es kann ein absoluter Pfad oder ein relativer Pfad sein; normalerweise funktioniert jede Art der Pfadangabe, solange der
> Pfad korrekt ist.

Beispiel mit dem vollständigen Pfad:

```json title="apps/meine_app.json"
{
  "home": "/home/benutzer/projekte/meine_app"
}
```

Beispiel mit dem relativen Pfad ausgehend vom Ordner `apps`:

```json title="apps/cluar.json"
{
  "home": "../../../Entwicklung/cluar"
}
```

Beispiel mit einer speziellen Abkürzung im Pfad, relativ zum Stammordner des Benutzers:

```json title="apps/meine_app.json"
{
  "home": "~/Projekte/MeineApp"
}
```

In der JSON-Datei ist es möglich, jede Konfiguration der Anwendung zu überschreiben; fügen Sie dem JSON-Objekt die Konfiguration der Anwendung hinzu, die Sie ändern möchten.

## Anwendungsadresse

Netuno verteilt den Zugriff auf Anwendungen automatisch über die Domain und Subdomain.

Wenn eine Anfrage bei Netuno eingeht, wird die Domain wie folgt verarbeitet:

- `http://`**meine-app-subdomain**`.meine-domain.org/`

Netuno sucht bis zum ersten Punkt, ob eine Anwendung mit diesem Namen existiert.

> Dabei wird das Zeichen `-` (Bindestrich) in der Subdomain automatisch durch `_` (Unterstrich) für den Namen der Anwendung ersetzt.
>
> Denn `-` (Bindestrich) ist kein gültiges Zeichen im Namen der Anwendung und `_` (Unterstrich) ist kein gültiges Zeichen in der Domain.
>
> Diese Anpassung erfolgt daher automatisch intern in Netuno.

Wenn eine Anwendung mit diesem Namen existiert, dann ist dies die Anwendung, die die Anfrage erhält.

Wenn keine Anwendung mit diesem Namen existiert, wird die Anfrage an die Standardanwendung (_default_) weitergeleitet.

Diese Domainauflösung funktioniert auch bei einer Sub-Subdomain, zum Beispiel:

- `http://`**meine-app-sub-subdomain**`.subdomain.meine-domain.org/`

Das heißt, bis zum ersten Punkt wird festgelegt, welche Anwendung die Anfrage zur Verarbeitung erhält.

Und Netuno ermöglicht es auch, eine exakte Adresse mit Domain für die Anwendung festzulegen; definieren Sie einfach die exakte Adresse, unter der die Anwendung funktionieren soll.

Mit der Konfiguration von `host` und `url` in den Anwendungen können die Adressen angepasst werden; mehr dazu unter:

- [URLs anpassen](/docs/academy/server/custom-urls)

> Die Verwendung der automatischen Methode zur Verarbeitung von Domains ermöglicht den Betrieb der Anwendungen in den allermeisten Fällen. Wenn es jedoch Situationen gibt, die eine völlig andere und spezifische Adresse für den Betrieb der Anwendung erfordern, dann ist es notwendig, diese in ihrer Konfiguration festzulegen.

## Entkoppelte Anwendungen in mehreren Datenbanken

Wenn es sich um Anwendungen mit völlig unterschiedlichen Bereichen handelt, macht es keinen Sinn, dass sie dieselbe Datenbank gemeinsam nutzen.

Stellen Sie sich vor, Sie haben eine Anwendung für den Versand von Newslettern, eine andere für die Verwaltung von Büchern und eine weitere für die Verwaltung von Lieferungen; keine davon benötigt Informationen, die in einer anderen Anwendung gespeichert sind, sie sind völlig unabhängig.

Daher gibt es keinen Grund, dieselbe Datenbank gemeinsam zu nutzen; stattdessen sollte jede ihre eigene Datenbank haben:

![Entkoppelte Anwendungen.](/docs/assets/business/apps-db-pt-desacopladas.svg "Entkoppelte Anwendungen.")

Auf diese Weise kennt keine Anwendung die in den anderen Anwendungen gespeicherten Informationen, und ihr gesamter Betrieb ist unabhängig von den anderen vorhandenen Anwendungen.

## Gekoppelte Anwendungen in derselben Datenbank

Wenn wir mit Anwendungen arbeiten, die Informationen gemeinsam nutzen müssen und bei denen ein großes Datenvolumen auftreten kann, ist die gemeinsame Nutzung der Datenbank die praktikabelste Lösung in Bezug auf die Leistung, aber nicht die beste Lösung in Bezug auf Datensicherheit und Integrität.

Daher werden aus Gründen der Sicherheit und Integrität normalerweise große Webanwendungen erstellt, bei denen alles in einer komplexen Anwendung zentralisiert ist, die ihre eigene exklusive Datenbank verwendet; wenn die Anwendung externe Daten benötigt, kann sie bei Bedarf mit anderen Datenbanken und Webservices integrieren.

In diesem Fall bietet Netuno bereits alle Mittel für die Entwicklung dieser Art von Anwendungen, aber es bietet auch eine gute Lösung für Anwendungen mit einer gemeinsam genutzten Datenbank.

Da das Hauptproblem die Datensicherheit und -integrität ist, werden bei Netuno, wenn mehrere Anwendungen dieselbe Datenbank verwenden, diese automatisch auf ihre Tabellen beschränkt, die mit ihren Formularen verbunden sind.

Es ermöglicht, das Formular und folglich seine Tabelle mit anderen Anwendungen zu teilen, die an die Datenbank gekoppelt sind.

Stellen Sie sich ein Szenario vor, in dem Sie eine Anwendung für die Kundenverwaltung, eine andere für die Lieferantenverwaltung und eine weitere für die Rechnungsstellung haben; dies, weil Sie sowohl Rechnungen von Lieferanten zu bezahlen als auch von Kunden zu erhalten haben.

Die Kundenanwendung sollte keine Daten mit der Lieferantenanwendung teilen; es sind unterschiedliche Anwendungen.

Aber die Rechnungsstellungsanwendung muss mit beiden Anwendungen integrieren, um die Daten aus der Kunden- und Lieferantenanwendung zu erhalten, um die Rechnungen verknüpfen und Mahnungen und Zahlungen in den verschiedenen Situationen verwalten zu können.

![Gekoppelte Anwendungen.](/docs/assets/business/apps-db-pt-acopladas.svg "Gekoppelte Anwendungen.")

Um sicherzustellen, dass die Anwendungen nicht in die sensiblen Daten der jeweils anderen eingreifen, wird außerdem empfohlen, für jede Anwendung einen unterschiedlichen Datenbankzugriff zu verwenden, und man kann auch über die Datenbank ihre Zugriffe auf Tabellen kontrollieren, um sicherzustellen, dass es keine unerwünschten Eingriffe gibt.

Im Übrigen übernimmt Netuno die Kontrolle, um zu trennen, was zu einer Anwendung oder einer anderen gehört, und auch, was zwischen ihnen gemeinsam genutzt wird.