---
sidebar_position: 10
id: translations
title: Traduceri
sidebar_label: Traduceri
---

Cum se traduc textele fixe ale interfeței site-ului web.

## Introducere

**Dicționarele** reprezintă sistemul de traduceri pentru textele fixe ale interfeței site-ului web — etichete, mesaje, texte ale butoanelor — lucruri care nu sunt conținut de pagină, ci text „încorporat” în cod și care totuși trebuie să existe în fiecare limbă.

Implică două formulare în backoffice:

- **Intrare** (`translation_entry`)
- **Dicționar** (`translation`)

## Intrare

Definește o „cheie” de traducere — **Cod** (`code`, folosit în cod pentru a prelua valoarea) și **Descriere**. Ex.: o intrare `formular-contact-succes`, folosită pentru mesajul de succes al formularului de contact (este exact aceasta care apare în [`ContactForm`](/docs/academy/cluar/components/functionality) din Funcționalitate).

## Dicționar

Este **valoarea tradusă** a unei Intrări, pentru o anumită **Limbă** (`language_id`) — câmpul **Valoare** (`value`, acceptă HTML).

:::info Fără valoare generică/fără limbă
Spre deosebire de [Setări](/docs/academy/cluar/settings), Dicționarul **nu are** un mecanism de fallback fără limbă — fiecare Intrare are nevoie de o Valoare definită explicit pentru fiecare limbă în care este folosită. Dacă lipsește traducerea într-o limbă, textul care apare este chiar codul Intrării (ex.: `formular-contact-succes`), nu o valoare generică.
:::

## Programatic

Clasa `website/src/common/Cluar.js` pune la dispoziție funcții pentru a citi intrările din dicționar, toate returnând codul intrării ca rezultat dacă nu există traducere (util pentru a observa traducerile lipsă):

- `Cluar.translation(intrare)` — obține valoarea tradusă în limba curentă, exact așa cum a fost salvată (poate include HTML).
- `Cluar.plainTranslation(intrare)` — la fel, dar elimină etichetele `<p>` și `<br>`. Este cea mai folosită în etichetele interfeței (butoane, câmpuri de formular, notificări).
- `Cluar.plainTitle(intrare)` — la fel, dar elimină doar etichetele `<p>`.
- `Cluar.plainHTML(intrare)` — elimină toate etichetele HTML.
- `Cluar.translationNoParagraph(intrare)` — elimină doar etichetele `<p>` (echivalent cu `plainTitle`).

## Pasul următor

Explorează [Șabloanele](/docs/academy/cluar/templates).