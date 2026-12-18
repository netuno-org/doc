---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## DockerでのOracleの設定

Dockerがインストールされていれば、Oracle Database Freeをコンテナで実行できます。方法は2つあります。単一の`docker run`コマンドを使用する方法と、`docker-compose.yml`ファイルを使用する方法です。

#### オプション1: Docker run

次のコマンドを実行してOracleイメージをダウンロードし、コンテナを起動します。

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free`はコンテナの名前です。
- `-p 1521:1521`は、お使いのマシンにOracleのデフォルトポートを公開します。
- `-e ORACLE_PWD=secret123`は、`sys`管理者ユーザーのパスワードを設定します。

#### オプション2: Docker Compose

次の内容で`docker-compose.yml`ファイルを作成します。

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

`oracle-data`ボリュームはデータベースのファイルを保持するため、コンテナを削除してもデータは失われません。

次にコンテナを起動します。

```shell
docker compose up -d
```

#### Oracleの準備ができているか確認する

初回起動には数分かかる場合があります。コンテナのログを確認してください。

```shell
docker logs -f oracle-free
```

`DATABASE IS READY TO USE!`というメッセージが表示されたら、Oracleの準備ができています。

## Netuno用のユーザーを作成する

NetunoがOracleに接続するには、専用のデータベースユーザーが必要です。Oracleではユーザーとそのスキーマは同じものなので、Netunoが作成するテーブルはこのユーザーに属します。

#### 1. 管理者としてデータベースに接続する

コンテナ内でSQL\*Plusを開き、`ORACLE_PWD`で定義したパスワードを使用して`sys`ユーザーで認証します。

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free`はコンテナの名前です。
- `sys/secret123`は管理者ユーザーとそのパスワードです。
- `//localhost:1521/FREEPDB1`は、Oracle Database Freeですぐに使用できるプラグ可能データベース（PDB）である`FREEPDB1`に接続します。
- `as sysdba`は管理者権限でセッションを開きます。

#### 2. プラグ可能データベースを選択する

ユーザーがルートコンテナ（`CDB$ROOT`）ではなく`FREEPDB1`内に作成されるように、セッションが`FREEPDB1`内で動作していることを確認します。

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> 上記の接続はすでに`FREEPDB1`を指しているため、このコマンドはそれを確認するだけですが、PDBを指定せずに接続した場合は必須です。

#### 3. ユーザーを作成する

`netuno`ユーザーをパスワード付きで作成し、そのテーブルが保存される`users`表領域の領域を使用できるようにします。

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. 権限を付与する

Netunoが接続して自身の構造を管理するために必要な権限をユーザーに付与します。

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION`は、ユーザーがデータベースに接続することを許可します。
- `CREATE TABLE`は、ユーザーがテーブルを作成することを許可します。
- `CREATE SEQUENCE`は、IDの生成に使用されるシーケンスをユーザーが作成することを許可します。
- `CREATE VIEW`は、ユーザーがビューを作成することを許可します。

#### 5. SQL\*Plusを終了する

```sql
EXIT;
```

`netuno`ユーザーは、Netunoアプリケーションの設定で使用できる状態になりました。

## 新しいアプリケーションを作成する

Oracleに接続する新しいアプリケーションをNetunoで作成するには、Netunoで新しいアプリケーションを作成する通常の手順に従い、データベースエンジンとして*oracle*を選択します。

次のチュートリアルの手順に従ってください。

Oracleデータベースエンジンを選択すると、Oracleデータベースへの接続に必要なデータの入力が求められます。

## アプリケーションの設定を変更する

アプリケーションがOracleで動作し、Oracleをアプリケーションの主要データベースとして使用するようにするには、次の環境設定を変更します。

```
/web/app/あなたのアプリ/config/_development.json
/web/app/あなたのアプリ/config/_production.json
/web/app/あなたのアプリ/config/_あなたの環境.json
```

設定は次のように行います。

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

主要データベースではなく代替データベースとして接続したい場合は、_"default"_をこの接続に希望する名前に変更してください。