---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Docker에서 Oracle 구성

Docker가 설치되어 있으면 컨테이너에서 Oracle Database Free를 실행할 수 있습니다. 방법은 두 가지입니다. 단일 `docker run` 명령을 사용하거나 `docker-compose.yml` 파일을 사용하는 것입니다.

#### 옵션 1: Docker run

Oracle 이미지를 다운로드하고 컨테이너를 시작하려면 다음 명령을 실행하세요:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free`는 컨테이너 이름입니다.
- `-p 1521:1521`은 로컬 머신에 Oracle 기본 포트를 노출합니다.
- `-e ORACLE_PWD=secret123`은 관리자 사용자 `sys`의 비밀번호를 설정합니다.

#### 옵션 2: Docker Compose

다음 내용으로 `docker-compose.yml` 파일을 생성하세요:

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

`oracle-data` 볼륨은 데이터베이스 파일을 보관하므로 컨테이너가 제거되어도 데이터가 손실되지 않습니다.

그런 다음 컨테이너를 시작하세요:

```shell
docker compose up -d
```

#### Oracle 준비 상태 확인

첫 시작에는 몇 분 정도 걸릴 수 있습니다. 컨테이너 로그를 확인하세요:

```shell
docker logs -f oracle-free
```

`DATABASE IS READY TO USE!` 메시지가 나타나면 Oracle이 준비된 것입니다.

## Netuno용 사용자 생성

Netuno가 Oracle에 연결하려면 데이터베이스에 자체 사용자가 필요합니다. Oracle에서는 사용자와 해당 스키마가 동일하므로 Netuno가 생성한 테이블은 이 사용자에게 속하게 됩니다.

#### 1. 관리자로 데이터베이스에 연결

컨테이너 내부에서 `sys` 사용자와 `ORACLE_PWD`에 정의한 비밀번호로 인증하여 SQL\*Plus를 여세요:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free`는 컨테이너 이름입니다.
- `sys/secret123`은 관리자 사용자와 해당 비밀번호입니다.
- `//localhost:1521/FREEPDB1`은 Oracle Database Free에서 바로 사용할 수 있도록 제공되는 플러그 가능 데이터베이스(PDB)인 `FREEPDB1`에 연결합니다.
- `as sysdba`는 관리자 권한으로 세션을 엽니다.

#### 2. 플러그 가능 데이터베이스 선택

세션이 `FREEPDB1` 내부에서 동작하는지 확인하세요. 그래야 사용자가 루트 컨테이너(`CDB$ROOT`)가 아닌 그곳에 생성됩니다:

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> 위 연결은 이미 `FREEPDB1`을 가리키므로 이 명령은 이를 확인하는 역할만 하지만, PDB를 지정하지 않고 연결한 경우에는 반드시 필요합니다.

#### 3. 사용자 생성

`netuno` 사용자를 비밀번호와 함께 생성하고, 테이블이 저장될 `users` 테이블스페이스의 공간을 사용할 수 있도록 허용하세요:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. 권한 부여

Netuno가 연결하고 자체 구조를 관리하는 데 필요한 권한을 사용자에게 부여하세요:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION`은 사용자가 데이터베이스에 연결할 수 있게 합니다.
- `CREATE TABLE`은 사용자가 테이블을 생성할 수 있게 합니다.
- `CREATE SEQUENCE`는 사용자가 ID 생성에 사용되는 시퀀스를 만들 수 있게 합니다.
- `CREATE VIEW`는 사용자가 뷰를 생성할 수 있게 합니다.

#### 5. SQL\*Plus 종료

```sql
EXIT;
```

`netuno` 사용자는 이제 Netuno 애플리케이션 구성에서 사용할 준비가 되었습니다.

## 새 애플리케이션 생성

Oracle에 연결된 새 애플리케이션을 Netuno에서 생성하려면 Netuno의 일반적인 새 애플리케이션 생성 단계를 따르고 *oracle* 데이터베이스 엔진을 선택하세요.

그런 다음 튜토리얼 단계를 따르세요:

Oracle 데이터베이스 엔진을 선택하면 Oracle 데이터베이스 연결에 필요한 데이터를 입력하라는 요청이 표시됩니다.

## 애플리케이션 구성 변경

애플리케이션이 Oracle과 함께 동작하고 Oracle을 애플리케이션의 기본 데이터베이스로 사용하도록 하려면 다음 환경 구성 파일을 변경하세요:

```
/web/app/내_앱/config/_development.json
/web/app/내_앱/config/_production.json
/web/app/내_앱/config/_내_환경.json
```

구성은 다음과 같이 해야 합니다:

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

대체 데이터베이스로 연결하고 기본 데이터베이스로 사용하지 않으려면 _"default"_를 이 연결에 원하는 이름으로 변경하세요.