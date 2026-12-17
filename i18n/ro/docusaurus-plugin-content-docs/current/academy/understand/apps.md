---
sidebar_position: 2
id: apps
title: Aplicații
---

Netuno este un server cu multiple aplicații și care distribuie accesul la aplicații prin domenii și subdomenii.

Multiple aplicații web care pot fi atât publice, cât și private, deoarece Netuno realizează construcția de backoffice-uri. Astfel, de regulă, aplicațiile au întotdeauna un acces privat, dar interfața publică este opțională.

La dezvoltarea mai multor aplicații în Netuno, acestea pot fi fie decuplate, fie cuplate la nivel de bază de date.

Aceasta înseamnă că putem partaja aceeași bază de date între multiple aplicații sau putem avea baze de date separate pentru fiecare aplicație.

## Dosarul aplicațiilor

Aplicațiile se află în dosarul `apps` din rădăcina Netuno.

Aici se găsesc toate aplicațiile pe care Netuno le poate utiliza.

Când creăm o aplicație nouă cu comanda:

- `./netuno app`

Un dosar cu numele aplicației este creat în dosarul `apps` pentru a conține întreaga structură a aplicației.

Când este necesar să se utilizeze o aplicație deja existentă, cum ar fi o aplicație disponibilă în GIT, trebuie clonată
în dosarul `apps`.

## Aplicații externe

Netuno permite să aveți aplicații în afara dosarului `apps`.

Pentru a configura o aplicație externă, trebuie creat fișierul `nume-aplicatie.json` în dosarul `apps`.

În acest fișier JSON trebuie să conțină un obiect cu cheia `home` și cu calea dosarului unde se află aplicația externă.

> Poate fi cale absolută, relativă, de obicei orice formă de definire a căii funcționează, atâta timp cât calea este corectă.

Exemplu cu calea completă:

```json title="apps/aplicatia_mea.json"
{
  "home": "/home/user/projects/aplicatia_mea"
}
```

Exemplu cu calea relativă din dosarul `apps`:

```json title="apps/aplicatia_cluar.json"
{
  "home": "../../../Dezvoltare/aplicatia_cluar"
}
```

Exemplu cu o scurtătură specială în cale, relativă la dosarul rădăcină al utilizatorului:

```json title="apps/aplicatia_mea.json"
{
  "home": "~/Proiecte/AplicatiaMea"
}
```

În fișierul JSON este posibil să suprascrieți orice configurație a aplicației; adăugați în obiectul JSON configurația aplicației pe care doriți să o modificați.

## Adresa aplicației

Netuno realizează automat distribuirea accesului la aplicații prin domeniu și subdomeniu.

Când ajunge o cerere în Netuno, domeniul este procesat după cum urmează:

- `http://`**minha-app-subdominio**`.meu-dominio.org/`

Netuno caută până la primul punct dacă există o aplicație cu acest nume.

> Deoarece caracterul `-` (liniuță) din subdomeniu este automat înlocuit cu `_` (liniuță de jos) pentru numele aplicației.
> 
> Pentru că `-` (liniuță) nu este un caracter valid în numele aplicației, iar `_` (liniuță de jos) nu este un caracter valid în domeniu.
> 
> Această adaptare, prin urmare, este făcută automat intern în Netuno.

Dacă există o aplicație cu acest nume, atunci aceasta va fi aplicația care primește cererea.

Dacă nu există nicio aplicație cu acest nume, atunci cererea va fi livrată aplicației implicite (_default_).

Această rezolvare de domenii funcționează și atunci când este un sub-subdomeniu, de exemplu:

- `http://`**minha-app-sub-subdominio**`.subdominio.meu-dominio.org/`

Adică, până la primul punct este definită care va fi aplicația care va primi cererea spre procesare.

Și Netuno permite, de asemenea, să definească o adresă exactă cu domeniu pentru aplicație; este suficient să definiți care va fi adresa exactă la care va funcționa aplicația.

Cu configurația de `host` și `url` în aplicații este posibil să personalizați adresele; vedeți mai multe despre:

- [Personalizarea URL-urilor](/docs/academy/server/custom-urls)

> Utilizarea formei automate pentru procesarea domeniilor permite funcționarea aplicațiilor în marea majoritate a cazurilor; dacă totuși există situații care necesită o adresă complet diferită și specifică pentru funcționarea aplicației, atunci este necesar să o definiți în configurația sa.

## Aplicații decuplate în multiple baze de date

Când este vorba de aplicații cu domenii complet diferite, atunci nu are sens să partajeze aceeași bază de date.

Imaginați-vă că aveți o aplicație pentru trimiterea de Newsletter, alta pentru gestionarea Cărților și alta pentru gestionarea Livrărilor, iar niciuna nu necesită informații stocate în altă aplicație; acestea sunt complet independente.

Astfel, nu există motiv să partajeze aceeași bază de date, ci fiecare să aibă propria bază de date:

![Aplicații decuplate.](/docs/assets/business/apps-db-pt-desacopladas.svg "Aplicații decuplate.")

În acest fel, nicio aplicație nu cunoaște informațiile stocate în celelalte aplicații, iar întreaga sa funcționare este independentă de celelalte aplicații existente.

## Aplicații cuplate în aceeași bază de date

Când lucrăm cu aplicații care trebuie să partajeze informații și care pot avea un volum mare de date, partajarea bazei de date este soluția cea mai viabilă la nivel de performanță, dar nu este cea mai bună soluție la nivel de securitate și integritate a datelor.

Astfel, din motive de securitate și integritate, de obicei sunt create aplicații web mari în care totul este centralizat într-o aplicație complexă care utilizează propria bază de date exclusivă; dacă aplicația are nevoie de date externe, atunci poate integra cu alte baze de date și servicii web dacă este necesar.

În acest caz, Netuno oferă deja toate mijloacele pentru dezvoltarea acestui tip de aplicații, dar oferă și o soluție bună pentru aplicațiile cu bază de date partajată.

Fiind principala problemă securitatea și integritatea datelor, cu Netuno, când mai multe aplicații utilizează aceeași bază de date, acestea sunt automat limitate la tabelele lor care sunt relacionate cu formularele lor.

Permite partajarea formularului și, în consecință, a tabelului său cu celelalte aplicații care sunt cuplate în baza de date.

Imaginați-vă un scenariu în care aveți o aplicație pentru gestionarea clienților, alta pentru gestionarea furnizorilor și alta pentru facturare, deoarece veți avea atât facturi de la furnizori de plătit, cât și de la clienți de încasat.

Aplicația de clienți nu trebuie să partajeze date cu aplicația de furnizori; sunt aplicații distincte.

Dar aplicația de facturare trebuie să integreze cu ambele aplicații pentru a obține datele din aplicația de clienți și de furnizori, pentru a putea relaționa facturile și a gestiona încasările și plățile în diverse situații.

![Aplicații cuplate.](/docs/assets/business/apps-db-pt-acopladas.svg "Aplicații cuplate.")

Pentru a garanti că aplicațiile nu interferă cu date sensibile una cu cealaltă, se recomandă, de asemenea, utilizarea de accese distincte la baza de date pentru fiecare aplicație și se poate controla încă prin baza de date accesul lor la tabele pentru a garanti că nu există interferențe nedorite.

De altfel, Netuno realizează controlul pentru a separa ce aparține unei aplicații sau alteia și, de asemenea, ce este partajat între ele.