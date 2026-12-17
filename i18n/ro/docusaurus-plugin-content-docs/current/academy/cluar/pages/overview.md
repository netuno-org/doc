---
sidebar_position: 1
id: overview
title: Prezentare generală
sidebar_label: Prezentare generală
---

**Pagina** este entitatea centrală a CLUAR: reprezintă un URL al site-ului web. Fiecare pagină aparține unei singure limbi — nu există o singură pagină „multilingvă”; fiecare limbă are propria sa pagină (cu propriul `link`, titlu, conținut etc.), iar acestea sunt legate între ele doar prin acțiunea de [clonare](/docs/academy/cluar/pages/cloning).

Fiecare pagină aparține unei organizații. Paginile pot avea subpagini și, implicit, aparțin organizației paginii părinte.

## Câmpuri

| Câmp | Descriere |
|---|---|
| **Titlu** (`title`) | Titlul paginii. |
| **Link** (`link`) | URL-ul paginii (de ex.: `/despre-noi`). |
| **Limbă** (`language_id`) | Limba căreia îi aparține această pagină. |
| **Părinte** (`parent_id`) | Pagina părinte, folosită pentru a construi ierarhia/breadcrumbs și submeniurile. |
| **Șablon** (`template`) | Șablonul folosit pentru a reda pagina (vezi [Șabloane](/docs/academy/cluar/templates)). Este un câmp de selecție în formular, populat dinamic cu folderele existente în `website/src/pages/Template/`. |
| **Stare** (`status_id`) | Ciornă sau Publicată — reflectă starea versiunii curente. |
| **Meniu** (`menu`) | Dacă este bifată, pagina apare în meniul de navigare. |
| **Titlu meniu** (`menu_title`) | Titlu alternativ de afișat în meniu (dacă este gol, se folosește Titlul paginii). |
| **Navigabil** (`navigable`) | Controlează dacă pagina este accesibilă direct (chiar și fără a apărea în meniu). |
| **Ordine** (`sorter`) | Poziția paginii între „surorile” sale (același `parent_id`). |
| **Descriere** / **Cuvinte-cheie** | Metaetichete SEO (`<meta name="description">` / `<meta name="keywords">`). |
| **Descriere pentru rețele sociale** / **Imagine pentru rețele sociale** | Folosite în etichetele Open Graph (`og:description`, `og:image`) când pagina este distribuită. |

## Următorul pas

Fiecare pagină are mai multe versiuni și trece printr-un flux de publicare — vezi [Versiuni și publicare](/docs/academy/cluar/pages/versions-publishing).