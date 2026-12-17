---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## 在 Docker 中配置 Oracle

安装 Docker 后，可以在容器中运行 Oracle Database Free。有两种方式可以实现：使用单条 `docker run` 命令，或使用 `docker-compose.yml` 文件。

#### 选项 1：Docker run

执行以下命令以下载 Oracle 镜像并启动容器：

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` 是容器名称。
- `-p 1521:1521` 将 Oracle 的默认端口暴露到您的机器上。
- `-e ORACLE_PWD=secret123` 设置管理员用户 `sys` 的密码。

#### 选项 2：Docker Compose

创建一个 `docker-compose.yml` 文件，内容如下：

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

`oracle-data` 卷用于保存数据库文件，因此当容器被删除时，数据不会丢失。

然后启动容器：

```shell
docker compose up -d
```

#### 检查 Oracle 是否已就绪

首次启动/初始化可能需要几分钟。跟踪容器日志：

```shell
docker logs -f oracle-free
```

当出现消息 `DATABASE IS READY TO USE!` 时，Oracle 已就绪。

## 为 Netuno 创建用户

Netuno 需要自己的数据库用户来连接 Oracle。在 Oracle 中，用户与其 schema 是同一个概念，因此 Netuno 创建的表将属于该用户。

#### 1. 以管理员身份连接数据库

在容器内打开 SQL\*Plus，使用用户 `sys` 和 `ORACLE_PWD` 中定义的密码进行身份验证：

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` 是容器名称。
- `sys/secret123` 是管理员用户及其密码。
- `//localhost:1521/FREEPDB1` 连接到 `FREEPDB1`，这是 Oracle Database Free 中开箱即用的可插拔数据库（PDB）。
- `as sysdba` 以管理员权限打开会话。

#### 2. 选择可插拔数据库

确保会话在 `FREEPDB1` 中运行，以便在该数据库中创建用户，而不是在根容器（`CDB$ROOT`）中创建：

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> 由于上面的连接已经指向 `FREEPDB1`，此命令只是确认这一点；但如果您在连接时未指定 PDB，则必须执行此命令。

#### 3. 创建用户

创建用户 `netuno` 并设置密码，同时允许其使用 `users` 表空间中的空间，其表将存储在该表空间中：

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. 授予权限

授予用户 Netuno 连接并管理其自身结构所需的权限：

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

现在可以在 Netuno 应用配置中使用用户 `netuno`。

## 创建新应用

要在 Netuno 中创建连接到 Oracle 的新应用，请按照在 Netuno 中创建新应用的常规步骤操作，并选择数据库引擎 *oracle*。

因此请按照教程步骤操作：

选择 Oracle 数据库引擎后，系统将要求提供用于连接 Oracle 数据库的数据。

## 修改应用配置

要使应用能够使用 Oracle，并将其作为应用的主数据库，请修改以下环境配置：

```
/web/app/你的应用/config/_development.json
/web/app/你的应用/config/_production.json
/web/app/你的应用/config/_你的环境.json
```

配置应按如下方式进行：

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

如果希望将其作为备用数据库而非主数据库连接，请将 _"default"_ 替换为该连接所需的自定义名称。