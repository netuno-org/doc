---
sidebar_position: 2
id: apps
title: Aplicații
---

Netuno este un server cu multiple aplicații și care distribuie accesul la aplicații prin domenii și subdomenii.

Mai multe aplicații web care pot fi atât publice, cât și private, deoarece Netuno realizează construcția de backoffice-uri. Deci, de regulă, aplicațiile au întotdeauna un acces privat, dar interfața publică este opțională.

La dezvoltarea mai multor aplicații în Netuno, acestea pot fi fie decuplate, fie cuplate la nivelul bazei de date.

Aceasta înseamnă că putem partaja aceeași bază de date între mai multe aplicații sau putem avea baze de date separate pentru fiecare aplicație.

## Pasta aplicațiilor

Aplicațiile se află în interiorul folderului `apps` din rădăcina Netuno.

Este locul unde se găsesc toate aplicațiile pe care Netuno le poate utiliza.

Când creăm o aplicație nouă cu comanda:

- `./netuno app`

Un folder cu numele aplicației este creat în interiorul folderului `apps` pentru a conține întreaga structură a aplicației.

Când este necesar să se utilizeze o aplicație existentă, cum ar fi una disponibilă pe GIT, aceasta trebuie clonată în interiorul folderului `apps`.

## Aplicații externe

Netuno permite să avem aplicații în afara folderului `apps`.

Pentru a configura o aplicație externă, trebuie creat fișierul `nume-aplicatie.json` în interiorul folderului `apps`.

În acest fișier JSON trebuie să existe un obiect cu cheia `home` și cu calea către folderul în care se află aplicația externă.

> Poate fi o cale absolută, relativă; de obicei orice mod de definire a căii funcționează, atâta timp cât
> calea este corectă.

Exemplu cu calea completă:

```json title="apps/aplicatia_mea.json"
{
  "home": "/home/utilizator/proiecte/aplicatia_mea"
}
```

Exemplu cu calea relativă din folderul `apps`:

```json title="apps/aplicatie_externa.json"
{
  "home": "../../../Dezvoltare/aplicatie_externa"
}
```

Exemplu cu o scurtătură specială în cale, relativă la folderul rădăcină al utilizatorului:

```json title="apps/aplicatia_mea.json"
{
  "home": "~/Proiecte/AplicatiaMea"
}
```

În fișierul JSON este posibil să suprascrieți orice configurație a aplicației; adăugați în obiectul JSON configurația aplicației pe care doriți să o modificați.

## Adresa aplicației

Netuno realizează automat distribuirea accesului la aplicații prin domeniu și subdomeniu.

Când ajunge o cerere în Netuno, domeniul este procesat astfel:

- `http://`**aplicatia-mea-subdomeniu**`.domeniul-meu.org/`

Netuno caută până la primul punct dacă există o aplicație cu acest nume.

> Deoarece caracterul `-` (cratimă) din subdomeniu este înlocuit automat cu `_` (liniuță de subliniere) pentru numele aplicației.
> 
> Pentru că `-` (cratimă) nu este un caracter valid în numele aplicației, iar `_` (liniuță de subliniere) nu este un caracter valid în domeniu.
> 
> Această adaptare este, așadar, făcută automat intern în Netuno.

Dacă există o aplicație cu acest nume, atunci aceasta va fi aplicația care primește cererea.

Dacă nu există nicio aplicație cu acest nume, atunci cererea va fi livrată aplicației implicite (_default_).

Această rezolvare a domeniilor funcționează și atunci când este un sub-subdomeniu, de exemplu:

- `http://`**aplicatia-mea-sub-subdomeniu**`.subdomeniu.domeniul-meu.org/`

Adică, până la primul punct este definită care va fi aplicația care va primi cererea spre procesare.

Și Netuno permite, de asemenea, definirea unei adrese exacte cu domeniu pentru aplicație; este suficient să definiți care va fi adresa exactă la care va funcționa aplicația.

Cu configurația `host` și `url` din aplicații este posibil să personalizați adresele; vedeți mai multe despre aceasta la:

- [Personalizarea URL-urilor](/docs/academy/server/custom-urls)

> Utilizarea modului automat pentru procesarea domeniilor permite funcționarea aplicațiilor în marea majoritate a cazurilor; totuși, dacă există situații care necesită o adresă complet diferită și specifică pentru funcționarea aplicației, atunci este necesar să o definiți în configurația sa.

## Aplicații decuplate în mai multe baze de date

Când este vorba de aplicații cu domenii de aplicare complet diferite, atunci nu are sens să partajeze aceeași bază de date.

Imaginați-vă că aveți o aplicație pentru trimiterea de newsletter, alta pentru gestionarea cărților și alta pentru gestionarea livrărilor, iar niciuna nu necesită informații stocate în altă aplicație; acestea sunt complet independente.

Astfel, nu există niciun motiv să partajeze aceeași bază de date; fiecare ar trebui să aibă propria bază de date:

![Aplicații decuplate.](/docs/assets/business/apps-db-pt-desacopladas.svg "Aplicații decuplate.")

În acest fel, nicio aplicație nu cunoaște informațiile stocate în celelalte aplicații, iar întreaga sa funcționare este independentă de celelalte aplicații existente.

## Aplicații cuplate la aceeași bază de date

Când lucrăm cu aplicații care trebuie să partajeze informații și poate exista un volum mare de date, partajarea bazei de date este soluția cea mai viabilă din punct de vedere al performanței, dar nu este cea mai bună soluție din punct de vedere al securității și integrității datelor.

Astfel, din motive de securitate și integritate, de obicei sunt create aplicații web mari, în care totul este centralizat într-o aplicație complexă care utilizează propria bază de date exclusivă; dacă aplicația are nevoie de date externe, atunci poate integra cu alte baze de date și servicii web, dacă este necesar.

În acest caz, Netuno oferă deja toate mijloacele pentru dezvoltarea acestui tip de aplicații, dar oferă și o soluție bună pentru aplicațiile cu bază de date partajată.

Deoarece principala problemă este securitatea și integritatea datelor, cu Netuno, atunci când mai multe aplicații utilizează aceeași bază de date, acestea sunt automat limitate la tabelele lor care sunt asociate formularelor lor.

Permite partajarea formularului și, în consecință, a tabelului său cu celelalte aplicații care sunt cuplate la baza de date.

Imaginați-vă un scenariu în care aveți o aplicație pentru gestionarea clienților, alta pentru gestionarea furnizorilor și alta pentru facturare, deoarece veți avea atât facturi de la furnizori de plătit, cât și de la clienți de încasat.

Aplicația de clienți nu trebuie să partajeze date cu aplicația de furnizori; sunt aplicații distincte.

Dar aplicația de facturare trebuie să se integreze cu ambele aplicații pentru a obține datele din aplicația de clienți și din cea de furnizori, pentru a putea corela facturile și a gestiona încasările și plățile în diverse situații.

![Aplicații cuplate.](/docs/assets/business/apps-db-pt-acopladas.svg "Aplicații cuplate.")

Pentru a garanta că aplicațiile nu interferează cu datele sensibile ale celorlalte, se recomandă, de asemenea, utilizarea de accese distincte la baza de date pentru fiecare aplicație; în plus, se pot controla, prin baza de date, accesurile lor la tabele, pentru a garanta că nu există interferențe nedorite.

În rest, Netuno realizează controlul pentru a separa ce aparține unei aplicații sau alteia și, de asemenea, ce este partajat între ele.