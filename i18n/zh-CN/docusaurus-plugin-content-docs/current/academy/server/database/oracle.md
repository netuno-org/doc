---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## 在 Docker 中配置 Oracle

安装 Docker 后，可以在容器中运行 Oracle Database Free。有两种方式：使用单个 `docker run` 命令，或使用 `docker-compose.yml` 文件。

#### 选项 1：Docker run

运行以下命令以下载 Oracle 镜像并启动容器：

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` 是容器名称。
- `-p 1521:1521` 将 Oracle 的默认端口暴露到你的机器上。
- `-e ORACLE_PWD=secret123` 设置 `sys` 管理员用户的密码。

#### 选项 2：Docker Compose

创建一个包含以下内容的 `docker-compose.yml` 文件：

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

`oracle-data` 卷保存数据库文件，因此删除容器时数据不会丢失。

然后启动容器：

```shell
docker compose up -d
```

#### 检查 Oracle 是否就绪

首次启动可能需要几分钟。跟踪容器日志：

```shell
docker logs -f oracle-free
```

当出现消息 `DATABASE IS READY TO USE!` 时，Oracle 已就绪。

## 为 Netuno 创建用户

Netuno 需要自己专用的数据库用户来连接 Oracle。在 Oracle 中，用户与其 schema 是同一个东西，因此 Netuno 创建的表将属于该用户。

#### 1. 以管理员身份连接数据库

在容器内打开 SQL\*Plus，使用 `sys` 用户和 `ORACLE_PWD` 中定义的密码进行身份验证：

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` 是容器名称。
- `sys/secret123` 是管理员用户及其密码。
- `//localhost:1521/FREEPDB1` 连接到 `FREEPDB1`，这是 Oracle Database Free 中预置可用的可插拔数据库（PDB）。
- `as sysdba` 以管理员权限打开会话。

#### 2. 选择可插拔数据库

确保会话在 `FREEPDB1` 中运行，以便用户在那里创建，而不是在根容器（`CDB$ROOT`）中创建：

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> 由于上面的连接已经指向 `FREEPDB1`，此命令只是确认它，但如果连接时未指定 PDB，则必须执行此命令。

#### 3. 创建用户

创建用户 `netuno` 并设置密码，允许其使用 `users` 表空间中的空间，其表将存储在该表空间中：

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. 授予权限

授予该用户 Netuno 连接和管理其自身结构所需的权限：

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` 允许用户连接数据库。
- `CREATE TABLE` 允许用户创建表。
- `CREATE SEQUENCE` 允许用户创建序列，用于生成 ID。
- `CREATE VIEW` 允许用户创建视图。

#### 5. 退出 SQL\*Plus

```sql
EXIT;
```

`netuno` 用户现在已准备好在 Netuno 应用配置中使用。

## 创建新应用

要在 Netuno 中创建连接到 Oracle 的新应用，请按照在 Netuno 中创建新应用的常规步骤操作，并选择 *oracle* 数据库引擎。

因此，请按照教程步骤操作：

选择 Oracle 数据库引擎后，系统会要求提供用于连接 Oracle 数据库的数据。

## 更改应用配置

要使应用能够使用 Oracle，并进而将 Oracle 作为应用的主数据库，请在以下位置更改环境配置：

```
/web/app/你的应用/config/_development.json
/web/app/你的应用/config/_production.json
/web/app/你的应用/config/_你的环境.json
```

配置应按以下方式进行：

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

如果希望将其作为备用数据库而不是主数据库进行连接，请将 _"default"_ 更改为该连接所需的名称。