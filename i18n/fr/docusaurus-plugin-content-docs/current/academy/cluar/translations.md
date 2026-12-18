---
sidebar_position: 10
id: translations
title: Traductions
sidebar_label: Traductions
---

Comment traduire les textes fixes de l'interface du site web.

## Introduction

**Dictionnaires** est le système de traduction des textes fixes de l'interface du site web — libellés, messages, textes des boutons — des éléments qui ne sont pas du contenu de page, mais du texte « intégré » dans le code, et qui doit tout de même exister dans chaque langue.

Cela implique deux formulaires dans le backoffice :

- **Entrée** (`translation_entry`)
- **Dictionnaire** (`translation`)

## Entrée

Définit une « clé » de traduction — **Code** (`code`, utilisé dans le code pour récupérer la valeur) et **Description**. Ex. : une entrée `formulaire-contact-succes`, utilisée pour le message de succès du formulaire de contact (c'est exactement celle qui apparaît dans le [`FormulaireContact`](/docs/academy/cluar/components/functionality) de la Fonctionnalité).

## Dictionnaire

C'est la **valeur traduite** d'une Entrée, pour une **Langue** (`language_id`) donnée — champ **Valeur** (`value`, accepte le HTML).

:::info Pas de valeur générique/pas de langue
Contrairement aux [Paramètres](/docs/academy/cluar/settings), le Dictionnaire **n'a pas** de mécanisme de repli sans langue — chaque Entrée doit avoir une Valeur définie explicitement pour chaque langue dans laquelle elle est utilisée. Si la traduction manque dans une langue, le texte qui apparaît est le code de l'Entrée lui-même (ex. : `formulaire-contact-succes`), et non une valeur générique.
:::

## Programmatiquement

La classe `website/src/common/Cluar.js` fournit des fonctions pour lire les entrées du dictionnaire, toutes renvoyant le code de l'entrée comme résultat s'il n'y a pas de traduction (utile pour repérer les traductions manquantes) :

- `Cluar.translation(entree)` — obtient la valeur traduite dans la langue actuelle, telle qu'elle a été enregistrée (peut inclure du HTML).
- `Cluar.plainTranslation(entree)` — idem, mais supprime les balises `<p>` et `<br>`. C'est la plus utilisée dans les libellés d'interface (boutons, champs de formulaire, notifications).
- `Cluar.plainTitle(entree)` — idem, mais supprime uniquement les balises `<p>`.
- `Cluar.plainHTML(entree)` — supprime toutes les balises HTML.
- `Cluar.translationNoParagraph(entree)` — supprime uniquement les balises `<p>` (équivalent à `plainTitle`).

## Étape suivante

Explorez les [Modèles](/docs/academy/cluar/templates).