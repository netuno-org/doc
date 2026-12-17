---
sidebar_position: 2
id: apps
title: Anwendungen
---

Netuno ist ein Server für mehrere Anwendungen, der den Zugriff auf die Anwendungen über Domains und Subdomains verteilt.

Mehrere Webanwendungen, die sowohl öffentlich als auch privat sein können, da Netuno den Aufbau von Backoffices ermöglicht. In der Regel haben Anwendungen daher immer einen privaten Zugriff, aber die öffentliche Oberfläche ist optional.

Bei der Entwicklung mehrerer Anwendungen in Netuno können diese sowohl entkoppelt als auch auf Datenbankebene gekoppelt sein.

Das bedeutet, dass wir dieselbe Datenbank für mehrere Anwendungen gemeinsam nutzen oder separate Datenbanken für jede Anwendung haben können.

## Anwendungsordner

Die Anwendungen befinden sich im Ordner `apps` im Stammverzeichnis von Netuno.

Dort befinden sich alle Anwendungen, die Netuno verwenden kann.

Wenn wir eine neue Anwendung mit dem Befehl erstellen:

- `./netuno app`

wird ein Ordner mit dem Namen der Anwendung im Ordner `apps` erstellt, um die gesamte Struktur der Anwendung zu enthalten.

Wenn eine bereits vorhandene Anwendung verwendet werden muss, etwa eine im Git verfügbare Anwendung, muss sie in den Ordner `apps` geklont werden.

## Externe Anwendungen

Netuno ermöglicht es, Anwendungen außerhalb des Ordners `apps` zu haben.

Um eine externe Anwendung zu konfigurieren, muss die Datei `anwendungsname.json` im Ordner `apps` erstellt werden.

Diese JSON-Datei muss ein Objekt mit dem Schlüssel `home` und dem Pfad des Ordners enthalten, in dem sich die externe Anwendung befindet.

> Es kann sowohl ein absoluter als auch ein relativer Pfad sein; normalerweise funktioniert jede Art der Pfadangabe, solange der Pfad korrekt ist.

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

Beispiel mit einer speziellen Pfadkürzung relativ zum Stammordner des Benutzers:

```json title="apps/meine_app.json"
{
  "home": "~/Projekte/MeineApp"
}
```

In der JSON-Datei ist es möglich, jede Konfiguration der Anwendung zu überschreiben; fügen Sie im JSON-Objekt die Konfiguration der Anwendung hinzu, die Sie ändern möchten.

## Anwendungsadresse

Netuno verteilt den Zugriff auf die Anwendungen automatisch über Domain und Subdomain.

Wenn eine Anfrage bei Netuno eingeht, wird die Domain folgendermaßen verarbeitet:

- `http://`**meine-app-subdomain**`.meine-domain.org/`

Netuno sucht bis zum ersten Punkt, ob eine Anwendung mit diesem Namen existiert.

> Dabei wird das Zeichen `-` (Bindestrich) in der Subdomain für den Namen der Anwendung automatisch durch `_` (Unterstrich) ersetzt.
>
> Denn `-` (Bindestrich) ist kein gültiges Zeichen im Namen der Anwendung und `_` (Unterstrich) ist kein gültiges Zeichen in der Domain.
>
> Diese Anpassung erfolgt daher automatisch intern in Netuno.

Wenn eine Anwendung mit diesem Namen existiert, erhält diese Anwendung die Anfrage.

Wenn keine Anwendung mit diesem Namen existiert, wird die Anfrage an die Standardanwendung (_default_) übergeben.

Diese Domain-Auflösung funktioniert auch bei einer Sub-Subdomain, zum Beispiel:

- `http://`**meine-app-sub-subdomain**`.subdomain.meine-domain.org/`

Das heißt, bis zum ersten Punkt wird festgelegt, welche Anwendung die Anfrage zur Verarbeitung erhält.

Und Netuno ermöglicht es auch, eine exakte Adresse mit Domain für die Anwendung festzulegen; legen Sie einfach fest, welche exakte Adresse die Anwendung verwenden soll.

Mit der Konfiguration von `host` und `url` in den Anwendungen lassen sich die Adressen anpassen; mehr dazu unter:

- [URLs anpassen](/docs/academy/server/custom-urls)

> Die automatische Domain-Verarbeitung ermöglicht den Betrieb der Anwendungen in den meisten Fällen; wenn es dennoch Situationen gibt, in denen eine völlig andere und spezifische Adresse für den Betrieb der Anwendung erforderlich ist, muss diese in ihrer Konfiguration festgelegt werden.

## Entkoppelte Anwendungen mit mehreren Datenbanken

Wenn es sich um Anwendungen mit völlig unterschiedlichen Bereichen handelt, ergibt es keinen Sinn, dass sie dieselbe Datenbank gemeinsam nutzen.

Stellen Sie sich vor, Sie haben eine Anwendung für den Versand von Newslettern, eine weitere für die Verwaltung von Büchern und eine weitere für die Verwaltung von Lieferungen; keine davon benötigt Informationen aus einer anderen Anwendung, sie sind völlig unabhängig.

Daher gibt es keinen Grund, dieselbe Datenbank gemeinsam zu nutzen; vielmehr sollte jede ihre eigene Datenbank haben:

![Entkoppelte Anwendungen.](/docs/assets/business/apps-db-pt-desacopladas.svg "Entkoppelte Anwendungen.")

Auf diese Weise kennt keine Anwendung die in den anderen Anwendungen gespeicherten Informationen, und ihr gesamter Betrieb ist unabhängig von den anderen vorhandenen Anwendungen.

## Gekoppelte Anwendungen in derselben Datenbank

Wenn wir mit Anwendungen arbeiten, die Informationen gemeinsam nutzen müssen und bei denen ein großes Datenvolumen auftreten kann, ist die gemeinsame Nutzung der Datenbank die praktikabelste Lösung in Bezug auf die Leistung, aber nicht die beste Lösung in Bezug auf Sicherheit und Datenintegrität.

Daher werden aus Gründen der Sicherheit und Integrität normalerweise große Webanwendungen erstellt, bei denen alles in einer komplexen Anwendung zentralisiert ist, die ihre eigene exklusive Datenbank verwendet; wenn die Anwendung externe Daten benötigt, kann sie bei Bedarf mit anderen Datenbanken und Webdiensten integriert werden.

In diesem Fall bietet Netuno bereits alle Mittel für die Entwicklung dieser Art von Anwendungen, aber auch eine gute Lösung für Anwendungen mit gemeinsamer Datenbank.

Da das Hauptproblem die Sicherheit und Datenintegrität ist, werden bei Netuno mehrere Anwendungen, die dieselbe Datenbank verwenden, automatisch auf ihre Tabellen beschränkt, die mit ihren Formularen verbunden sind.

Es ermöglicht, das Formular und folglich seine Tabelle für die anderen Anwendungen freizugeben, die in der Datenbank gekoppelt sind.

Stellen Sie sich das Szenario vor, in dem Sie eine Anwendung für die Kundenverwaltung, eine weitere für die Lieferantenverwaltung und eine weitere für die Fakturierung haben, denn Sie haben sowohl Lieferantenrechnungen zu bezahlen als auch Kundenrechnungen zu begleichen.

Die Kundenanwendung sollte keine Daten mit der Lieferantenanwendung gemeinsam nutzen; es sind unterschiedliche Anwendungen.

Die Fakturierungsanwendung muss jedoch mit beiden Anwendungen integriert werden, um die Daten aus der Kunden- und der Lieferantenanwendung zu erhalten, damit sie Rechnungen verknüpfen und Inkassi sowie Zahlungen in den verschiedenen Situationen verwalten kann.

![Gekoppelte Anwendungen.](/docs/assets/business/apps-db-pt-acopladas.svg "Gekoppelte Anwendungen.")

Um sicherzustellen, dass die Anwendungen nicht in sensible Daten der jeweils anderen eingreifen, wird außerdem empfohlen, für jede Anwendung unterschiedliche Datenbankzugriffe zu verwenden; zudem können deren Tabellenzugriffe über die Datenbank gesteuert werden, um unerwünschte Eingriffe zu vermeiden.

Im Übrigen übernimmt Netuno die Kontrolle, um zu trennen, was zu der einen oder anderen Anwendung gehört und was zwischen ihnen gemeinsam genutzt wird.