---
id: oracle
title: Oracle
sidebar_label: Oracle
---

## Configuração do Oracle no Docker

Com o Docker instalado, é possível executar o Oracle Database Free num container. Existem duas formas de fazer isto: com um único comando `docker run`, ou com um ficheiro/arquivo `docker-compose.yml`.

#### Opção 1: Docker run

Execute o seguinte comando para efetuar o download da imagem do Oracle e iniciar o container:

```shell
docker run -d --name oracle-free -p 1521:1521 -e ORACLE_PWD=secret123 container-registry.oracle.com/database/free
```

- `--name oracle-free` é o nome do container.
- `-p 1521:1521` expõe a porta padrão do Oracle na sua máquina.
- `-e ORACLE_PWD=secret123` define a palavra-passe/senha do utilizador/usuário administrador `sys`.

#### Opção 2: Docker Compose

Crie um ficheiro/arquivo `docker-compose.yml` com o seguinte conteúdo:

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

O volume `oracle-data` guarda os ficheiros/arquivos da base de dados, assim os seus dados não são perdidos quando o container for removido.

Depois inicie o container:

```shell
docker compose up -d
```

#### Verificar se o Oracle está pronto

O primeiro arranque/inicialização pode demorar alguns minutos. Acompanhe os logs do container:

```shell
docker logs -f oracle-free
```

Quando aparecer a mensagem `DATABASE IS READY TO USE!`, o Oracle está pronto.

## Criar um Utilizador/Usuário para o Netuno

O Netuno precisa do seu próprio utilizador/usuário na base de dados para se conectar ao Oracle. No Oracle, um utilizador/usuário e o seu schema são a mesma coisa, por isso as tabelas criadas pelo Netuno vão pertencer a este utilizador/usuário.

#### 1. Conectar à base de dados como administrador

Abra o SQL\*Plus dentro do container, autenticado com o utilizador/usuário `sys` e a senha definida em `ORACLE_PWD`:

```shell
docker exec -it oracle-free sqlplus sys/secret123@//localhost:1521/FREEPDB1 as sysdba
```

- `oracle-free` é o nome do container.
- `sys/secret123` é o utilizador/usuário administrador e a sua senha.
- `//localhost:1521/FREEPDB1` conecta ao `FREEPDB1`, a base de dados plugável (PDB) que vem pronta a usar no Oracle Database Free.
- `as sysdba` abre a sessão com privilégios de administrador.

#### 2. Selecionar a base de dados plugável

Certifique-se de que a sessão está a trabalhar dentro do `FREEPDB1`, para que o utilizador/usuário seja criado ali e não no container raiz (`CDB$ROOT`):

```sql
ALTER SESSION SET CONTAINER = FREEPDB1;
```

> Como a conexão acima já aponta para o `FREEPDB1`, este comando apenas o confirma, mas é obrigatório caso tenha conectado sem especificar a PDB.

#### 3. Criar o utilizador/usuário

Crie o utilizador/usuário `netuno` com a sua senha e permita que utilize espaço no tablespace `users`, onde as suas tabelas serão armazenadas:

```sql
CREATE USER netuno IDENTIFIED BY "secret123" QUOTA UNLIMITED ON users;
```

#### 4. Conceder as permissões

Dê ao utilizador/usuário as permissões necessárias para o Netuno se conectar e gerir a sua própria estrutura:

```sql
GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE VIEW TO netuno;
```

- `CREATE SESSION` permite ao utilizador/usuário conectar-se à base de dados.
- `CREATE TABLE` permite ao utilizador/usuário criar tabelas.
- `CREATE SEQUENCE` permite ao utilizador/usuário criar sequências, utilizadas para gerar os IDs.
- `CREATE VIEW` permite ao utilizador/usuário criar views.

#### 5. Sair do SQL\*Plus

```sql
EXIT;
```

O utilizador/usuário `netuno` está agora pronto para ser utilizado na configuração da aplicação Netuno.

## Criar uma nova aplicação

Para criar uma nova aplicação no Netuno conectada ao Oracle, siga os passos normais de criação de uma nova aplicação no Netuno e escolha o motor de base de dados *oracle*.

Assim siga os passos do tutorial:

Depois de escolher o motor de base de dados Oracle, serão pedidos os dados para realizar a conexão à base de dados Oracle.

## Alterar a configuração de aplicações

Para uma aplicação poder trabalhar com o Oracle e passar assim a utilizar o Oracle como base de dados principal da aplicação, altere as configurações de ambiente em:

```
/web/app/SUA_APP/config/_development.json
/web/app/SUA_APP/config/_production.json
/web/app/SUA_APP/config/_SEU_AMBIENTE.json
```

A configuração deverá ser feita da seguinte forma:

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

Caso queira conectar como uma base de dados alternativa e não principal, então troque o _"default"_ para o nome desejado para esta conexão.
