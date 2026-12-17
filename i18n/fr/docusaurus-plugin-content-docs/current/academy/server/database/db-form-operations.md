---
id: db-form-operations
title: Form et les opérations de base de données
sidebar_label: DB Form
---

## Avant de commencer

Avant de procéder, assurez-vous d'avoir des notions de SQL et de relations entre tables telles que « un à plusieurs » et « plusieurs à un ».

De plus, il est nécessaire d'avoir une connaissance préalable des `Forms` de Netuno et de leur organisation pour tirer le maximum de DB Form.

## Introduction

En développement logiciel, nous devons souvent récupérer des informations dans une base de données, et le faire avec du SQL brut rend les choses plutôt lourdes et stressantes. Query transforme la construction de requêtes SQL en une expérience intuitive et sans stress. Avec lui, vous pouvez créer des requêtes puissantes en utilisant des méthodes conviviales qui abstraient la complexité du SQL brut et offrent une approche de développement de requêtes alignée sur votre processus de réflexion.

## Comment ça fonctionne

Au cœur de DB Form se trouve la capacité de structurer des commandes SQL en utilisant des objets et des méthodes. Au lieu d'écrire directement les commandes SQL, DB Form vous permet d'utiliser un mécanisme orienté objet pour définir des requêtes et des opérations de manière programmatique.

Chaque requête ou opération de base de données est représentée comme un objet.

Vous créez des instances de classes de requête qui encapsulent différentes parties du SQL, comme la sélection, le filtrage, le regroupement, etc. Vous exécutez également les opérations de suppression, d'insertion et de mise à jour d'enregistrements.

## Initialisation

Tout commence par l'initialisation de DB Form, qui doit savoir quel sera le nom du formulaire de base ou principal qui sera utilisé ; autrement dit, les formulaires dans Netuno représentent toujours des tables dans la base de données, donc c'est la même chose que de dire quelle est la table de base ou la table principale.

Dans cet exemple, nous initialisons DB Form à partir du formulaire/table `personnes` :

```javascript
const dbFormPersonnes = _db.form("personnes")
```

Une fois DB Form initialisé, nous pouvons effectuer des requêtes ou des opérations.

## Requête simple

DB Form fournit deux méthodes très courantes pour obtenir des données, en plus de la pagination et des résultats distincts, qui sont :

- `all` - Tous les enregistrements sous forme de liste.
- `first` - Obtient uniquement le premier enregistrement.

Voir les exemples suivants.

Pour obtenir toutes les personnes :

```javascript
const dbPersonnes = _db.form("personnes")
    .all()
```

Pour obtenir une seule personne :

```javascript
const dbPersonne = _db.form("personnes")
    .first()
```

## Filtres et conditions

Avec `where`, nous pouvons filtrer les données qui respectent certaines conditions.

Voir quelques exemples :

```js
const dbPersonne = _db.form("personnes")
    .where(_db.where("personnes_utilisateur_id").equals(_user.id))
    .first()
```

```js
const dbPersonnes = _db.form("personnes")
    .where(
        _db.where("type").in(_val.list().add("client").add("admin"))
            .and("email").notEqual(null)
    ).all()
```

## Comparaisons Where

`_db.where` fournit l'objet [DBFormWhere](/docs/library/objects/DBFormWhere) qui prend en charge les opérations de comparaison suivantes :

Comparaisons avec les opérateurs numériques et textuels :

-  `equal(...)` ou `equals(...)` - Vérifie l'égalité, c'est `=`.
-  `notEqual(...)` ou `notEquals(...)` - Vérifie si c'est différent de la valeur passée, c'est `<>`.
-  `greaterThan(...)` - Vérifie si c'est supérieur à la valeur passée, c'est `>`.
-  `lessThan(...)` - Vérifie si c'est inférieur à la valeur passée, c'est `<`.
-  `greaterOrEqualsThan(...)` - Vérifie si c'est supérieur ou égal à la valeur passée, c'est `>=`.
-  `lessOrEqualsThan(...)` - Vérifie si c'est inférieur ou égal à la valeur passée, c'est `<=`.

Conditions de texte avec l'opérateur `LIKE` :

-  `startsWith('texte')` - Vérifie si cela commence par le préfixe donné, c'est `LIKE '...%'`.
-  `endsWith('texte')` - Vérifie si cela se termine par le suffixe donné, c'est `LIKE '%...'`.
-  `contains('texte')` - Vérifie si cela contient le terme, c'est `LIKE '%...%'`.

Conditions avec des listes avec l'opérateur `IN` :

-  `in(_val.list()...)` - Vérifie si c'est égal à une valeur de la liste, c'est la condition `IN (...)`.
-  `notIn(_val.list()...)` - Vérifie si ce n'est égal à aucune valeur de la liste, c'est la condition `NOT IN (...)`.

## Exemples pratiques de requête

`DB Form` est accessible depuis la ressource `_db.form('form')` ; une fois invoqué, vous avez en main la requête de base qui peut être configurée en utilisant les méthodes et objets disponibles dans celui-ci.

### Plusieurs-vers-un et résultats distincts

```javascript
const requete = _db.form('personnes')
    .where(
        _db.where('nom').startsWith('jean')
        .and(
             _db.where('email').contains('jea')
             .or('email').endsWith('fr')
         )
    )
    .link('emploi', _db.where('code').equal('responsable'))
    .join(
        _db.manyToOne(
            'netuno_user', 
            'personnes_utilisateur_id',  
            _db.where('mail').startsWith('jean')
        ).join(
            _db.manyToOne(
                'netuno_group',
                'group_id',
                _db.where('code').equal('personnes')
            )
        )
    )
    .get("personnes.nom", "personnes_nom")
    .get("personnes.actif", "personnes_actif")
    .get("personnes.uid", "personnes_uid")
    .debug(true)
    .distinct(true)

const resultats = requete.all();
```

Dans l'exemple ci-dessus, nous effectuons une requête sur la table `personnes` en la reliant à deux autres tables, `emploi` et `netuno_user`, où `emploi` est reliée via la méthode `link` et `netuno_user` via `join`. Il est possible d'observer que `link` est beaucoup plus simplifié que `join`, car `link` réutilise la relation du `Form` de Netuno pour mapper la relation, tandis que `join` utilise uniquement les informations fournies dans la méthode. On peut également remarquer les autres méthodes et objets utilisés, comme :

- `where` : Objet fourni pour construire des conditions pour une table.
- `link` : Méthode qui relie la table principale à une autre table en utilisant les critères du `Form` de Netuno.
- `join` : Méthode qui reçoit un objet de relation entre tables.
- `get` : Méthode qui définit les champs qui seront retournés dans la requête.
- `manyToOne` : Objet qui définit le type de relation entre tables, dans ce cas une relation de type `plusieurs-vers-un`.
- `debug` : Méthode qui détermine si la requête construite sera imprimée dans la console.
- `distinct` : Méthode qui détermine si la commande `DISTINCT` sera appliquée à la requête.
- `all` : Méthode qui exécute la requête et retourne les résultats sous forme de liste.

> La méthode `link` ne doit être utilisée que lorsque les tables possèdent déjà une relation via le `Form` de Netuno.

### Premier enregistrement avec relation et tri

```javascript
const requete = _db.form('personnes')
    .where(
        _db.where('nom').startsWith('jean')
        .and('email').in(
            _val.list().add('premier@mail.com').add('deuxieme@mail.com'))
    )
    .link('emploi')
    .get("personnes.nom", "personnes_nom")
    .get("personnes.actif", "personnes_actif")
    .get("emploi.code", "emploi_code")
    .order('personnes.age', 'desc')
    .debug(true)

const premierResultat = requete.first();
```
À la fin de l'exemple ci-dessus, nous invoquons la méthode `first()` ; elle retourne la première occurrence trouvée lors de l'exécution de la requête, et si aucune n'est trouvée, elle retournera `null`.

### Pagination

```javascript
const requete = _db.form('personnes')
    .link(
        'emploi', 
        _db.link('tache')
    )
    .get("personnes.nom", "personnes_nom")
    .get("personnes.actif", "personnes_actif")
    .get("emploi.code", "emploi_code")
    .group("personnes.id")
    .debug(true)

const page = requete.page(_db.pagination(1, 10));
```

> Le numéro de page dans l'objet Pagination commence à 1, donc l'exemple ci-dessus équivaut à : `offset = 0` et `limit = 10`.  

À la fin de l'exemple ci-dessus, nous invoquons la méthode `page()` en passant comme paramètre l'objet `pagination` qui contient les préférences de pagination. Elle retournera un objet page avec les attributs équivalents, par exemple :

```json
{
	"hasNext": false,
	"hasPrevious": false,
	"items": [
		{
			"emploi_code": "stagiaire",
			"personnes_actif": true,
			"personnes_nom": "Julie Martin"
		},
		{
			"emploi_code": "responsable",
			"personnes_actif": true,
			"personnes_nom": "Lucas Bernard"
		}
	],
	"pageNumber": 1,
	"pageSize": 10,
	"totalElements": 2,
	"totalPages": 1
}
```

## Insérer des enregistrements

Pour insérer des données dans la base de données, nous utilisons la méthode `insert`, par exemple :

```javascript
const dbPersonneInseree = _db.form("personnes")
    .set("nom", "Camille Durand")
    .set("email", "camille@mail.com")
    .insert();
```

Avec le résultat de `insert`, nous pouvons obtenir l'id de l'enregistrement qui a été inséré dans la base de données.

Ainsi, dans `dbPersonneInseree`, on obtient l'`id` de l'enregistrement inséré de la façon suivante :

```javascript
_log.info("ID de la personne insérée : "+ dbPersonneInseree.getInt('id'))
```

## Modifier des enregistrements

Grâce à l'objet DB Form, vous pouvez mettre à jour les enregistrements de la requête de manière simple et intuitive.

```javascript
_db.form('personnes')
    .link(
        'emploi',
        _db.where('code').equal('stagiaire')
    )
    .set("nom", "nouveau nom")
    .set("email", "monnouvelemail@mail.com")
    .update();
```

> `Important`. La méthode `update()` mettra à jour toutes les occurrences de la requête, alors soyez attentif lors de son utilisation.

> De plus, vous pouvez utiliser d'autres méthodes combinées comme `order()` et `limit()` pour améliorer vos requêtes.

## Supprimer des enregistrements

DB Form permet également de supprimer les enregistrements retournés par la requête de manière simple.

```javascript
_db.form('personnes')
    .link(
        'emploi',
        _db.where('code').equal('stagiaire')
    )
    .delete();
```

> `Important`. La méthode `delete()` supprimera toutes les occurrences de la requête, alors soyez attentif lors de son utilisation.

> Comme pour les autres, il est possible de combiner d'autres méthodes comme `order()` et `limit()` pour améliorer les résultats.