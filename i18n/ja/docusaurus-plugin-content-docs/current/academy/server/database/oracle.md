---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## DockerでのOracleの設定

Dockerがインストールされている環境では、Oracle Database Freeをコンテナで実行できます。これには、単一の`docker run`コマンドを使用する方法と、`docker-compose.yml`ファイルを使用する方法の2つがあります。

#### オプション1: Docker run

次のコマンドを実行してOracleイメージをダウンロードし、コンテナを起動します:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` はコンテナ名です。
- `-p 1521:1521` はOracleの標準ポートをマシンに公開します。
- `-e ORACLE_PWD=secret123` は管理者ユーザー `sys` のパスワードを設定します。

#### オプション2: Docker Compose

次の内容で `docker-compose.yml` ファイルを作成します:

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

`oracle-data` ボリュームはデータベースのファイルを保存するため、コンテナが削除されてもデータは失われません。

次にコンテナを起動します:

```shell
docker compose up -d
```

#### Oracleの準備完了を確認する

初回起動/初期化には数分かかる場合があります。コンテナのログを確認してください:

```shell
docker logs -f oracle-free
```

`DATABASE IS READY TO USE!` というメッセージが表示されたら、Oracleの準備は完了です。

## Netuno用のユーザーを作成する

NetunoがOracleに接続するには、データベースに専用のユーザーが必要です。Oracleではユーザーとそのスキーマは同じものなので、Netunoが作成するテーブルはこのユーザーに属します。

#### 1. 管理者としてデータベースに接続する

コンテナ内でSQL\*Plusを開き、`sys` ユーザーと `ORACLE_PWD` で定義したパスワードで認証します:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` はコンテナ名です。
- `sys/secret123` は管理者ユーザーとそのパスワードです。
- `//localhost:1521/FREEPDB1` はOracle Database Freeでそのまま利用できるプラガブルデータベース（PDB）`FREEPDB1` に接続します。
- `as sysdba` は管理者権限でセッションを開きます。

#### 2. プラガブルデータベースを選択する

セッションが `FREEPDB1` 内で動作していることを確認してください。これにより、ユーザーはルートコンテナ（`CDB$ROOT`）ではなく、ここに作成されます:

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> 上記の接続はすでに `FREEPDB1` を指しているため、このコマンドは確認のみになりますが、PDBを指定せずに接続した場合は必須です。

#### 3. ユーザーを作成する

`netuno` ユーザーをパスワード付きで作成し、テーブルが保存される `users` 表領域（テーブルスペース）を使用できるようにします:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. 権限を付与する

Netunoが接続し、自身の構造を管理するために必要な権限をユーザーに付与します:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` はユーザーがデータベースに接続できるようにします。
- `CREATE TABLE` はユーザーがテーブルを作成できるようにします。
- `CREATE SEQUENCE` はID生成に使用されるシーケンスを作成できるようにします。
- `CREATE VIEW` はビューを作成できるようにします。

#### 5. SQL\*Plusを終了する

```sql
EXIT;
```

`netuno` ユーザーは、Netunoアプリケーションの設定で使用する準備ができました。

## 新しいアプリケーションを作成する

Oracleに接続する新しいアプリケーションをNetunoで作成するには、Netunoで新しいアプリケーションを作成する通常の手順に従い、データベースエンジンとして *oracle* を選択します。

その後、チュートリアルの手順に従ってください:

Oracleデータベースエンジンを選択すると、Oracleデータベースへの接続に必要な情報の入力が求められます。

## アプリケーション設定を変更する

アプリケーションがOracleで動作し、Oracleをアプリケーションのメインデータベースとして使用するようにするには、次の環境設定を変更します:

```
/web/app/あなたのアプリ/config/_development.json
/web/app/あなたのアプリ/config/_production.json
/web/app/あなたのアプリ/config/_あなたの環境.json
```

設定は次のように行います:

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

代替データベースとして接続し、メインデータベースとして使用しない場合は、_"default"_ をこの接続に希望する名前に変更してください。