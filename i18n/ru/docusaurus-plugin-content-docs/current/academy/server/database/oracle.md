---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Настройка Oracle в Docker

При установленном Docker можно запустить Oracle Database Free в контейнере. Это можно сделать двумя способами: одной командой `docker run` или с помощью файла `docker-compose.yml`.

#### Вариант 1: Docker run

Выполните следующую команду, чтобы загрузить образ Oracle и запустить контейнер:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` — имя контейнера.
- `-p 1521:1521` открывает стандартный порт Oracle на вашей машине.
- `-e ORACLE_PWD=secret123` задаёт пароль администратора `sys`.

#### Вариант 2: Docker Compose

Создайте файл `docker-compose.yml` со следующим содержимым:

```yaml
services:
  oracle-free:
    image: container-registry.oracle.com/database/free:latest
    container_name: oracle-free
    ports:
      - "1521:1521"
    environment:
      ORACLE_PWD: secret123
    volumes:
      - oracle-data:/opt/oracle/oradata
    restart: unless-stopped

volumes:
  oracle-data:
```

Том `oracle-data` хранит файлы базы данных, поэтому ваши данные не будут потеряны при удалении контейнера.

Затем запустите контейнер:

```shell
docker compose up -d
```

#### Проверка готовности Oracle

Первый запуск может занять несколько минут. Следите за логами контейнера:

```shell
docker logs -f oracle-free
```

Когда появится сообщение `DATABASE IS READY TO USE!`, Oracle готов.

## Создание пользователя для Netuno

Netuno нужен собственный пользователь базы данных для подключения к Oracle. В Oracle пользователь и его схема — это одно и то же, поэтому таблицы, созданные Netuno, будут принадлежать этому пользователю.

#### 1. Подключение к базе данных как администратор

Откройте SQL\*Plus внутри контейнера, авторизовавшись как пользователь `sys` с паролем, заданным в `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` — имя контейнера.
- `sys/secret123` — администратор и его пароль.
- `//localhost:1521/FREEPDB1` подключается к `FREEPDB1`, подключаемой базе данных (PDB), которая уже готова к использованию в Oracle Database Free.
- `as sysdba` открывает сеанс с привилегиями администратора.

#### 2. Выбор подключаемой базы данных

Убедитесь, что сеанс работает внутри `FREEPDB1`, чтобы пользователь был создан там, а не в корневом контейнере (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Поскольку подключение выше уже указывает на `FREEPDB1`, эта команда лишь подтверждает это, но она обязательна, если вы подключились без указания PDB.

#### 3. Создание пользователя

Создайте пользователя `netuno` с его паролем и разрешите ему использовать пространство в табличном пространстве `users`, где будут храниться его таблицы:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Предоставление разрешений

Дайте пользователю разрешения, необходимые Netuno для подключения и управления собственной структурой:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` позволяет пользователю подключаться к базе данных.
- `CREATE TABLE` позволяет пользователю создавать таблицы.
- `CREATE SEQUENCE` позволяет пользователю создавать последовательности, используемые для генерации ID.
- `CREATE VIEW` позволяет пользователю создавать представления.

#### 5. Выход из SQL\*Plus

```sql
EXIT;
```

Пользователь `netuno` теперь готов к использованию в конфигурации приложения Netuno.

## Создание нового приложения

Чтобы создать новое приложение в Netuno, подключённое к Oracle, выполните обычные шаги создания нового приложения в Netuno и выберите движок базы данных *oracle*.

Затем следуйте шагам руководства:

После выбора движка базы данных Oracle будут запрошены данные для подключения к базе данных Oracle.

## Изменение конфигурации приложений

Чтобы приложение могло работать с Oracle и использовать Oracle как основную базу данных приложения, измените настройки окружения в:

```
/web/app/ВАШЕ_ПРИЛОЖЕНИЕ/config/_development.json
/web/app/ВАШЕ_ПРИЛОЖЕНИЕ/config/_production.json
/web/app/ВАШЕ_ПРИЛОЖЕНИЕ/config/_ВАШЕ_ОКРУЖЕНИЕ.json
```

Конфигурация должна выглядеть так:

```
    ...
    "db": {
        "default": {
            "password": "secret123",
            "engine": "oracle",
            "host": "localhost",
            "name": "FREEPDB1",
            "username": "netuno",
            "port": "1521"
        },
        ...
    },
    ...
```

Если вы хотите подключиться как к альтернативной, а не основной базе данных, замените _"default"_ на желаемое имя для этого подключения.