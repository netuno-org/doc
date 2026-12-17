---
sidebar_position: 12
id: permissions
title: Permisiuni
sidebar_label: Permisiuni
---

Cum este controlat accesul la backoffice prin roluri și organizații.

## Introducere

CLUAR controlează accesul la backoffice prin **roluri** (grupuri), atribuite persoanelor dintr-o **organizație**. Fiecare serviciu REST al serverului este clasificat într-o categorie de acces, iar doar cine are rolul potrivit, în organizația potrivită, îl poate folosi.

## Roluri

Există 5 roluri predefinite (`user_group`):

| Cod | Nume |
|---|---|
| `administrator` | Administrator |
| `editor` | Editor |
| `author` | Autor |
| `contributor` | Colaborator |
| `subscriber` | Abonat |

:::info Nu toate rolurile au încă permisiuni atribuite
În prezent, doar **Administrator** și **Editor** au acces la ceva în mod real — sunt singurele roluri menționate în regulile de acces (vezi mai jos). Autor, Colaborator și Abonat există deja ca opțiune în formular, dar încă nu au niciun acces configurat; atribuirea unuia dintre aceste roluri cuiva nu îi oferă, în prezent, acces la nimic în backoffice.
:::

## Organizație

O persoană are un rol doar **în contextul unei organizații** — legătura se face în `Organizație > Membri` (`organization_people`), asociind Persoană + Organizație + Rol.

În prezent există o singură organizație, cu codul `admins`, și în ea sunt verificate toate permisiunile. Entitatea `organization` suportă o ierarhie (`parent_id`, organizații „părinte”), dar această ierarhie nu este încă folosită în regulile actuale de permisiuni — toate verificările indică direct organizația `admins`.

## Primul acces la modul de editare

CLUAR distinge două locuri diferite unde se face autentificarea:

- **Backoffice-ul Netuno** (portul `9000` în dezvoltare) — aici se gestionează direct utilizatorii Netuno (`netuno_user`, perechea nume de utilizator/parolă) și toate entitățile, inclusiv Persoană și Roluri.
- **Zona Rezervată** a site-ului propriu-zis (`/login`, portul `3000` în dezvoltare) — aici intră zilnic editorul de conținut, pentru a accesa modul de editare al paginilor.

Pentru a intra în Zona Rezervată și a avea modul de editare disponibil, este nevoie de un utilizator Netuno cu autentificare care să fie asociat cu o **Persoană**, legată de organizația `admins` cu rolul **Administrator** sau **Editor** (vezi [Organizație](#organizație) mai sus).

### Utilizator implicit

Fișierul `server/setup/030-people.js` din CLUAR creează deja implicit o Persoană „admin” legată de utilizatorul Netuno cu `id: 2`, iar `server/setup/050-organization_people.js` leagă deja acea Persoană de organizația `admins` cu rolul **Administrator** — adică acest utilizator are deja acces total din start.

Autentificarea acestui utilizator implicit este:

```
utilizator: admin
parolă: admin
```

Cu aceste date de autentificare, se poate intra direct în Zona Rezervată (`/login`) ca Administrator — fără a fi nevoie de vreun pas suplimentar în backoffice-ul Netuno mai întâi.

:::info Schimbă parola implicită în producție
`admin`/`admin` este o acreditare cunoscută și previzibilă. Înainte ca un site să ajungă în producție, schimbă parola acestui utilizator (sau creează un Administrator nou și dezactivează-l pe acesta).
:::

### Crearea de noi utilizatori

Există două căi posibile:

**Prin Zona Rezervată (recomandat):** în `Utilizatori > Creează utilizator`, un singur formular cere nume, nume de utilizator, parolă, e-mail, Organizație și Rol — și creează totul dintr-o dată: utilizatorul Netuno, Persoana (deja legată de acest utilizator) și legătura cu organizația/rolul ales. Nu este nevoie să treci prin backoffice-ul Netuno.

**Doar prin backoffice-ul Netuno:** deoarece backoffice-ul oferă acces direct la toate entitățile, este posibil să faci aceiași 3 pași manual, fără să pleci de acolo:

1. Creează utilizatorul Netuno (`netuno_user`), cu numele de utilizator și parola alese.
2. Creează o **Persoană**, asociind-o cu acel utilizator Netuno.
3. În `Organizație > Membri`, asociază acea Persoană cu organizația `admins`, cu rolul Administrator sau Editor.

În ambele cazuri, persoana creată poate deja să intre pe `/login` și să aibă acces la modul de editare.

## Cum sunt aplicate permisiunile

Fiecare serviciu al serverului este clasificat într-una dintre aceste categorii, definite în `server/core/cluar.permission.*`:

| Categorie | Cine are acces | Exemple |
|---|---|---|
| **Publice** | Oricine, fără autentificare | Contact, avatar, autentificare |
| **Gestionarea conținutului** | Administrator + Editor | Pagini, versiuni, componente, dicționar, acțiuni |
| **Administrarea site-ului** | Doar Administrator | Configurări, limbi, sincronizare |
| **Gestionarea acceselor** | Doar Administrator | Organizații, persoane, utilizatori |

Orice serviciu care nu este listat într-una dintre aceste categorii este **respins implicit** — este o decizie deliberată a codului (comentată explicit în fișier), astfel încât uitarea clasificării unui serviciu nou să ducă la blocare, și nu la acces liber din neatenție.

:::info Permisiunile nu sunt aplicate în mediul de dezvoltare
În mediul `dev`, `cluar.permission.*` eliberează toate serviciile imediat la început, înainte de orice verificare — adică **permisiunile sunt într-adevăr aplicate doar în producție/staging**. Când testezi local, orice utilizator autentificat are acces la tot, indiferent de rol.
:::

## Interfața: meniul filtrează și după permisiune

Pe lângă blocarea de pe server, meniul lateral al Zonei Rezervate (`website/src/components/SideMenu`) filtrează și elementele vizibile în funcție de rolul persoanei autentificate — pentru a nu afișa opțiuni pe care aceasta nu ar avea permisiunea să le folosească.

:::info Menține cele două liste sincronizate
Lista cu „cine poate vedea ce” din `SideMenu` este menținută manual aliniată cu `cluar.permission.*`, `cluar.permission.*` și `cluar.permission.*` din `cluar.permission.*` — sunt două liste separate, una în frontend și alta în backend. Când adaugi un serviciu protejat nou, trebuie să actualizezi ambele; doar modificarea serverului ascunde eroarea (meniul continuă să afișeze o opțiune care în practică va fi respinsă), iar doar modificarea meniului nu protejează nimic în realitate.
:::

## Cum să protejezi un serviciu nou

1. Creează serviciul în mod normal în `server/services/`.
2. Adaugă calea serviciului (`path/method`) la lista corectă din `server/core/cluar.permission.*` — `cluar.permission.*`, `cluar.permission.*` sau `cluar.permission.*` — în funcție de cine trebuie să îl poată folosi. Dacă este public, adaugă-l la `cluar.permission.*`.
3. Dacă serviciul are un element corespunzător în meniul Zonei Rezervate, actualizează și `SideMenu` pentru ca filtrul să corespundă permisiunii reale.