---
sidebar_position: 12
id: permissions
title: Berechtigungen
sidebar_label: Berechtigungen
---

Wie der Zugriff auf das Backoffice durch Rollen und Organisationen gesteuert wird.

## Einführung

CLUAR steuert den Zugriff auf das Backoffice über **Rollen** (Gruppen), die Personen innerhalb einer **Organisation** zugewiesen werden. Jeder REST-Dienst des Servers wird in eine Zugriffskategorie eingestuft, und nur wer die richtige Rolle innerhalb der richtigen Organisation hat, kann ihn verwenden.

## Rollen

Es gibt 5 vordefinierte Rollen (`user_group`):

| Code | Name |
|---|---|
| `administrator` | Administrator |
| `editor` | Redakteur |
| `author` | Autor |
| `contributor` | Mitarbeiter |
| `subscriber` | Abonnent |

:::info Nicht alle Rollen haben bereits Berechtigungen zugewiesen
Heute haben nur **Administrator** und **Redakteur** tatsächlich Zugriff auf etwas – sie sind die einzigen Rollen, die in den Zugriffsregeln referenziert werden (siehe unten). Autor, Mitarbeiter und Abonnent existieren bereits als Option im Formular, haben aber noch keinen konfigurierten Zugriff; die Zuweisung einer dieser Rollen gibt der Person heute keinen Zugriff auf irgendetwas im Backoffice.
:::

## Organisation

Eine Person hat eine Rolle nur **im Kontext einer Organisation** – die Verknüpfung erfolgt unter `Organisation > Mitglieder` (`organization_people`), indem Person + Organisation + Rolle zugeordnet werden.

Heute gibt es nur eine Organisation mit dem Code `admins`, und in ihr werden alle Berechtigungen geprüft. Die Entität `organization` unterstützt Hierarchie (`parent_id`, „übergeordnete“ Organisationen), aber diese Hierarchie wird in den aktuellen Berechtigungsregeln noch nicht verwendet – alle Prüfungen verweisen direkt auf die Organisation `admins`.

## Erster Zugriff auf den Bearbeitungsmodus

CLUAR unterscheidet zwei verschiedene Orte, an denen man sich anmeldet:

- Das **Netuno-Backoffice** (Port `9000` in der Entwicklung) – dort werden die Netuno-Benutzer (`netuno_user`, das Paar Benutzername/Passwort) und alle Entitäten einschließlich Person und Rollen direkt verwaltet.
- Der **Reservierte Bereich** der Website selbst (`/login`, Port `3000` in der Entwicklung) – dort meldet sich der Inhaltsredakteur täglich an, um auf den Bearbeitungsmodus der Seiten zuzugreifen.

Um auf den Reservierten Bereich zuzugreifen und den Bearbeitungsmodus verfügbar zu haben, benötigt man einen Netuno-Benutzer mit Login, der mit einer **Person** verknüpft ist, die mit der Organisation `admins` und der Rolle **Administrator** oder **Redakteur** verbunden ist (siehe [Organisation](#organisation) oben).

### Standardbenutzer

Die Datei `server/setup/030-people.js` von CLUAR erstellt standardmäßig bereits eine „admin“-Person, die mit dem Netuno-Benutzer mit `id: 2` verknüpft ist, und `server/setup/050-organization_people.js` verknüpft diese Person bereits mit der Organisation `admins` und der Rolle **Administrator** – das heißt, dieser Benutzer wird bereits mit vollständigem Zugriff angelegt.

Der Login dieses Standardbenutzers ist:

```
Benutzername: admin
Passwort: admin
```

Mit diesen Zugangsdaten kann man sich direkt im Reservierten Bereich (`/login`) als Administrator anmelden – ohne zuvor einen zusätzlichen Schritt im Netuno-Backoffice durchführen zu müssen.

:::info Ändere das Standardpasswort in der Produktion
`admin`/`admin` ist eine bekannte und vorhersehbare Anmeldeinformation. Bevor eine Website in die Produktion geht, ändere das Passwort dieses Benutzers (oder erstelle einen neuen Administrator und deaktiviere diesen).
:::

### Neue Benutzer erstellen

Es gibt zwei mögliche Wege:

**Über den Reservierten Bereich (empfohlen):** in `Benutzer > Benutzer erstellen` fragt ein einziges Formular nach Name, Benutzername, Passwort, E-Mail, Organisation und Rolle – und erstellt alles auf einmal: den Netuno-Benutzer, die Person (bereits mit diesem Benutzer verknüpft) und die Verknüpfung zur gewählten Organisation/Rolle. Man muss nicht über das Netuno-Backoffice gehen.

**Nur über das Netuno-Backoffice:** Da das Backoffice direkten Zugriff auf alle Entitäten bietet, kann man dieselben 3 Schritte auch manuell ausführen, ohne es zu verlassen:

1. Den Netuno-Benutzer (`netuno_user`) mit dem gewählten Benutzername/Passwort erstellen.
2. Eine **Person** erstellen und sie mit diesem Netuno-Benutzer verknüpfen.
3. In `Organisation > Mitglieder` diese Person mit der Organisation `admins` und der Rolle Administrator oder Redakteur verknüpfen.

In beiden Fällen kann die erstellte Person sich bereits bei `/login` anmelden und auf den Bearbeitungsmodus zugreifen.

## Wie Berechtigungen angewendet werden

Jeder Serverdienst wird in eine dieser Kategorien eingestuft, die in `server/core/cluar.permission.*` definiert sind:

| Kategorie | Wer hat Zugriff | Beispiele |
|---|---|---|
| **Öffentlich** | Jede Person, ohne Anmeldung | Kontakt, Avatar, Login |
| **Inhaltsverwaltung** | Administrator + Redakteur | Seiten, Versionen, Komponenten, Wörterbuch, Aktionen |
| **Website-Verwaltung** | Nur Administrator | Konfigurationen, Sprachen, Synchronisierung |
| **Zugriffsverwaltung** | Nur Administrator | Organisationen, Personen, Benutzer |

Jeder Dienst, der in keiner dieser Kategorien aufgeführt ist, wird **standardmäßig verweigert** – das ist eine bewusste Entscheidung des Codes (ausdrücklich in der Datei kommentiert), damit das Vergessen, einen neuen Dienst einzustufen, zu einer Sperre führt und nicht versehentlich zu freiem Zugriff.

:::info Berechtigungen werden in der Entwicklungsumgebung nicht angewendet
In der Umgebung `dev` gibt `cluar.permission.*` alle Dienste sofort zu Beginn frei, vor jeder Prüfung – das heißt, **die Berechtigungen werden nur in Produktion/Staging tatsächlich angewendet**. Beim lokalen Testen hat jeder angemeldete Benutzer Zugriff auf alles, unabhängig von der Rolle.
:::

## Oberfläche: Das Menü filtert auch nach Berechtigung

Zusätzlich zur Blockierung auf dem Server filtert das Seitenmenü des Reservierten Bereichs (`website/src/components/SideMenu`) auch die sichtbaren Einträge entsprechend der Rolle der angemeldeten Person – damit keine Optionen angezeigt werden, für die sie keine Berechtigung hätte.

:::info Beide Listen synchron halten
Die Liste „wer was sehen darf“ im `SideMenu` wird manuell mit `cluar.permission.*`, `cluar.permission.*` und `cluar.permission.*` aus `cluar.permission.*` abgeglichen – es sind zwei getrennte Listen, eine im Frontend und eine im Backend. Beim Hinzufügen eines neuen geschützten Dienstes müssen beide aktualisiert werden; nur den Server zu ändern verdeckt den Fehler (das Menü zeigt weiterhin eine Option an, die in der Praxis verweigert wird), und nur das Menü zu ändern schützt tatsächlich nichts.
:::

## Wie man einen neuen Dienst schützt

1. Erstelle den Dienst normal in `server/services/`.
2. Füge den Pfad des Dienstes (`path/method`) zur richtigen Liste in `server/core/cluar.permission.*` hinzu – `cluar.permission.*`, `cluar.permission.*` oder `cluar.permission.*` – je nachdem, wer ihn verwenden darf. Wenn er öffentlich ist, füge ihn zu `cluar.permission.*` hinzu.
3. Wenn der Dienst einen entsprechenden Eintrag im Menü des Reservierten Bereichs hat, aktualisiere auch das `SideMenu`, damit der Filter mit der tatsächlichen Berechtigung übereinstimmt.