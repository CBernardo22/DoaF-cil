# Projeto da Solução

## Arquitetura

O sistema segue a arquitetura cliente-servidor em três camadas:

```mermaid
flowchart LR
    A[Front-end<br>HTML, CSS e JavaScript] -- requisições HTTP / JSON --> B[API REST<br>Node.js + Express]
    B -- SQL --> C[(Banco de Dados<br>SQLite)]
    C --> B
    B --> A
```

- **Front-end:** páginas HTML que usam `fetch` para chamar a API.
- **Back-end:** API em Node.js com Express, onde ficam as validações e regras de negócio.
- **Banco de dados:** SQLite, um arquivo local criado a partir do `database/script.sql`.

## Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML, CSS e JavaScript | Front-end |
| Node.js | Back-end |
| Express | Criação da API REST |
| SQLite (módulo node:sqlite, nativo do Node.js) | Banco de dados |
| Git e GitHub | Controle de versão |
| VS Code | Editor de código |

## Modelo Físico de Dados

```mermaid
erDiagram
    USUARIOS ||--o{ ALIMENTOS : cadastra
    USUARIOS ||--o{ RESERVAS : faz
    ALIMENTOS ||--o{ RESERVAS : possui

    USUARIOS {
        INTEGER id PK
        TEXT nome
        TEXT email
        TEXT telefone
        TEXT senha
        TEXT tipo
        TEXT token
    }
    ALIMENTOS {
        INTEGER id PK
        INTEGER doador_id FK
        TEXT nome
        INTEGER quantidade
        TEXT unidade
        TEXT validade
        TEXT data_cadastro
    }
    RESERVAS {
        INTEGER id PK
        INTEGER alimento_id FK
        INTEGER ong_id FK
        INTEGER quantidade
        TEXT status
        TEXT data_reserva
    }
```

O script completo está em [`database/script.sql`](../database/script.sql).

## Diagrama de Classes

```mermaid
classDiagram
    class Usuario {
        id
        nome
        email
        telefone
        senha
        tipo
        token
    }
    class Alimento {
        id
        doador_id
        nome
        quantidade
        unidade
        validade
        data_cadastro
        quantidadeDisponivel()
        diasAteVencer()
    }
    class Reserva {
        id
        alimento_id
        ong_id
        quantidade
        status
        data_reserva
    }
    Usuario "1" --> "*" Alimento : doa
    Usuario "1" --> "*" Reserva : reserva
    Alimento "1" --> "*" Reserva
```

## Rotas da API

| Método | Rota | Descrição | RF |
|---|---|---|---|
| POST | /api/usuarios | Cadastro | RF-01 |
| POST | /api/login | Login | RF-02 |
| GET / PUT | /api/perfil | Ver e editar perfil | RF-10 |
| PUT | /api/senha | Alterar senha | RF-11 |
| POST | /api/alimentos | Cadastrar alimento | RF-03 |
| GET | /api/alimentos/meus | Doações do doador | RF-04 |
| DELETE | /api/alimentos/:id | Excluir alimento | RF-05 |
| GET | /api/alimentos | Alimentos disponíveis | RF-06 |
| POST | /api/reservas | Reservar | RF-07 |
| GET | /api/reservas | Listar reservas | RF-07, RF-09 |
| PUT | /api/reservas/:id/cancelar | Cancelar reserva | RF-08 |
| PUT | /api/reservas/:id/retirar | Confirmar retirada | RF-09 |

## Wireframes

As telas foram feitas de forma simples, com formulários e tabelas. As imagens das telas prontas estão na seção [5. Interface do Sistema](5-Interface.md).

| Tela | RF | História de Usuário |
|---|---|---|
| Cadastro | RF-01 | HU01 |
| Login | RF-02 | HU02 |
| Painel do doador | RF-03, RF-04, RF-05, RF-09 | HU03, HU04, HU05, HU09 |
| Painel da ONG | RF-06, RF-07, RF-08 | HU06, HU07, HU08 |
| Perfil | RF-10, RF-11 | HU10 |
