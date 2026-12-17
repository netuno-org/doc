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
| `editor` | Editor |
| `author` | Autor |
| `contributor` | Mitarbeiter |
| `subscriber` | Abonnent |

:::info Noch nicht allen Rollen sind Berechtigungen zugewiesen
Derzeit haben nur **Administrator** und **Editor** tatsächlich Zugriff auf etwas – sie sind die einzigen Rollen, die in den Zugriffsregeln referenziert werden (siehe unten). Autor, Mitarbeiter und Abonnent existieren bereits als Option im Formular, haben aber noch keinen konfigurierten Zugriff; wenn man jemandem eine dieser Rollen zuweist, erhält dieser derzeit keinen Zugriff auf irgendetwas im Backoffice.
:::

## Organisation

Eine Person hat nur **innerhalb des Kontexts einer Organisation** eine Rolle – die Verknüpfung erfolgt unter `Organisation > Mitglieder` (`organization_people`), indem Person + Organisation + Rolle zugeordnet werden.

Derzeit gibt es nur eine Organisation mit dem Code `admins`, und in ihr werden alle Berechtigungen geprüft. Die Entität `organization` unterstützt eine Hierarchie (`parent_id`, „übergeordnete“ Organisationen), aber diese Hierarchie wird in den aktuellen Berechtigungsregeln noch nicht verwendet – alle Prüfungen verweisen direkt auf die Organisation `admins`.

## Erster Zugriff auf den Bearbeitungsmodus

CLUAR unterscheidet zwei verschiedene Orte, an denen man sich anmeldet:

- Das **Netuno-Backoffice** (Port `9000` in der Entwicklung) – hier werden die Netuno-Benutzer (`netuno_user`, das Paar Benutzername/Passwort) und alle Entitäten direkt verwaltet, einschließlich Person und Rollen.
- Der **Geschützte Bereich** der Website selbst (`/login`, Port `3000` in der Entwicklung) – hier meldet sich der Inhaltseditor im Alltag an, um auf den Bearbeitungsmodus der Seiten zuzugreifen.

Um sich im Geschützten Bereich anzumelden und den Bearbeitungsmodus verfügbar zu haben, wird ein Netuno-Benutzer mit Login benötigt, der mit einer **Person** verknüpft ist, die mit der Organisation `admins` in der Rolle **Administrator** oder **Editor** verbunden ist (siehe [Organisation](#organisation) oben).

### Standardbenutzer

Die Datei `server/setup/030-people.js` von CLUAR erstellt standardmäßig bereits eine Person „admin“, die mit dem Netuno-Benutzer mit `id: 2` verknüpft ist, und `server/setup/050-organization_people.js` verknüpft diese Person bereits mit der Organisation `admins` in der Rolle **Administrator** – das heißt, dieser Benutzer wird bereits mit vollem Zugriff angelegt.

Die Zugangsdaten dieses Standardbenutzers sind:

```
Benutzer: admin
Passwort: admin
```

Mit diesen Zugangsdaten können Sie sich direkt im Geschützten Bereich (`/login`) bereits als Administrator anmelden – ohne zuvor einen zusätzlichen Schritt im Netuno-Backoffice durchführen zu müssen.

:::info Ändern Sie das Standardpasswort in der Produktion
`admin`/`admin` ist ein bekanntes und vorhersehbares Zugangsdatenpaar. Bevor eine Website in die Produktion geht, ändern Sie das Passwort dieses Benutzers (oder erstellen Sie einen neuen Administrator und deaktivieren Sie diesen).
:::

### Neue Benutzer erstellen

Es gibt zwei mögliche Wege:

**Über den Geschützten Bereich (empfohlen):** Unter `Benutzer > Benutzer erstellen` fragt ein einziges Formular nach Name, Benutzername, Passwort, E-Mail, Organisation und Rolle – und erstellt alles auf einmal: den Netuno-Benutzer, die Person (bereits mit diesem Benutzer verknüpft) und die Verknüpfung zur gewählten Organisation/Rolle. Ein Umweg über das Netuno-Backoffice ist nicht nötig.

**Nur über das Netuno-Backoffice:** Da das Backoffice direkten Zugriff auf alle Entitäten bietet, können dieselben 3 Schritte auch manuell durchgeführt werden, ohne es zu verlassen:

1. Den Netuno-Benutzer (`netuno_user`) mit dem gewählten Benutzernamen/Passwort erstellen.
2. Eine **Person** erstellen und sie mit diesem Netuno-Benutzer verknüpfen.
3. Unter `Organisation > Mitglieder` diese Person der Organisation `admins` in der Rolle Administrator oder Editor zuordnen.

In beiden Fällen kann die erstellte Person sich bereits bei `/login` anmelden und auf den Bearbeitungsmodus zugreifen.

## Wie die Berechtigungen angewendet werden

Jeder Serverdienst wird in eine dieser Kategorien eingestuft, die in `server/core/cluar.permission.*` definiert sind:

| Kategorie | Wer Zugriff hat | Beispiele |
|---|---|---|
| **Öffentlich** | Jede Person, ohne Login | Kontakt, Avatar, Login |
| **Inhaltsverwaltung** | Administrator + Editor | Seiten, Versionen, Komponenten, Wörterbuch, Aktionen |
| **Website-Administration** | Nur Administrator | Einstellungen, Sprachen, Synchronisierung |
| **Zugriffsverwaltung** | Nur Administrator | Organisationen, Personen, Benutzer |

Jeder Dienst, der in keiner dieser Kategorien aufgeführt ist, wird **standardmäßig verweigert** – dies ist eine bewusste Entscheidung im Code (explizit in der Datei kommentiert), damit das Vergessen der Klassifizierung eines neuen Dienstes zu einer Blockierung führt und nicht versehentlich zu freiem Zugriff.

:::info Berechtigungen werden in der Entwicklungsumgebung nicht angewendet
In der Umgebung `dev` gibt `cluar.permission.*` alle Dienste sofort zu Beginn frei, vor jeder Prüfung – das heißt, **die Berechtigungen werden nur in Produktion/Staging tatsächlich angewendet**. Beim lokalen Testen hat jeder angemeldete Benutzer Zugriff auf alles, unabhängig von der Rolle.
:::

## Oberfläche: Das Menü filtert ebenfalls nach Berechtigung

Zusätzlich zur Blockierung auf dem Server filtert das Seitenmenü des Geschützten Bereichs (`website/src/components/SideMenu`) die sichtbaren Einträge entsprechend der Rolle der angemeldeten Person – um keine Optionen anzuzeigen, für deren Nutzung sie keine Berechtigung hätte.

:::info Beide Listen synchron halten
Die Liste „wer was sehen darf“ im `SideMenu` wird manuell mit `cluar.permission.*`, `cluar.permission.*` und `cluar.permission.*` von `cluar.permission.*` abgeglichen – es sind zwei getrennte Listen, eine im Frontend und eine im Backend. Beim Hinzufügen eines neuen geschützten Dienstes müssen beide aktualisiert werden; nur den Server zu ändern verbirgt den Fehler (das Menü zeigt weiterhin eine Option an, die in der Praxis verweigert wird), und nur das Menü zu ändern schützt tatsächlich nichts.
:::

## Wie man einen neuen Dienst schützt

1. Erstellen Sie den Dienst wie gewohnt in `server/services/`.
2. Fügen Sie den Dienstpfad (`path/method`) zur richtigen Liste in `server/core/cluar.permission.*` hinzu – `cluar.permission.*`, `cluar.permission.*` oder `cluar.permission.*` – je nachdem, wer ihn verwenden darf. Wenn er öffentlich ist, fügen Sie ihn zu `cluar.permission.*` hinzu.
3. Wenn der Dienst einen entsprechenden Eintrag im Menü des Geschützten Bereichs hat, aktualisieren Sie auch das `SideMenu`, damit der Filter mit der tatsächlichen Berechtigung übereinstimmt.