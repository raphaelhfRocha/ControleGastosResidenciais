# RECS - Sistema de controle de gastos residenciais

![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL%20Server-Database-CC2927?logo=microsoftsqlserver&logoColor=white)

RECS é uma aplicação full stack para controle de gastos residenciais, com cadastro de pessoas, categorias e transações financeiras, incluindo consultas de totais por pessoa e por categoria.

## Visão geral

O projeto foi desenvolvido com foco em:

- Organização de receitas e despesas da residência;
- Validações de regras de negócio no front-end e no back-end;
- Visualização consolidada de saldo por pessoa e por categoria;
- Arquitetura simples e didática para evolução futura.

## Funcionalidades

- Cadastro de pessoas
- Listagem de pessoas
- Edição e exclusão de pessoas
- Cadastro de categorias
- Listagem de categorias
- Cadastro de transações
- Listagem de transações com nome da pessoa e descrição da categoria
- Consulta de totais por pessoa (receitas, despesas e saldo)
- Consulta de totais por categoria (receitas, despesas e saldo)
- Total geral ao final de cada consulta consolidada

## Regras de negócio implementadas

- Nome da pessoa e obrigatorio
- Descrição e finalidade da categoria são obrigatórias
- Finalidade da categoria aceita apenas: `Despesa`, `Receita` ou `Ambas`
- Tipo da transação aceita apenas: `Despesa` ou `Receita`
- Valor da transação deve ser maior que zero
- Categoria da transação deve ser compatível com o tipo
- Categoria com finalidade `Ambas` aceita os dois tipos
- Pessoa menor de 18 anos so pode lancar transação do tipo `Despesa`
- Exclusão de pessoa por ID inexistente retorna `404 Not Found`

## Arquitetura

O repositorio esta organizado em 3 módulos:

```text
RECS/
|- Back-end/RecsServer      # API ASP.NET Core + Entity Framework Core
|- Front-end/recs-client    # React + TypeScript + Vite
|- Database/RecsDatabase.sql# Script de criação e carga inicial
```

## Tecnologias

Back-end:

- ASP.NET Core 8
- Entity Framework Core 8
- SQL Server
- Swagger (OpenAPI)

Front-end:

- React 19
- TypeScript
- Vite
- Axios
- React Router DOM

## Como executar o projeto

### 1. Pré-requisitos

- .NET SDK 8+
- Node.js 18+ (recomendado 20+)
- SQL Server
- npm

### 2. Banco de dados

1. Abra o SQL Server Management Studio.
2. Execute o script:

```sql
Database/RecsDatabase.sql
```

Isso cria o banco `Recs`, tabelas e dados iniciais.

### 3. Back-end (API)

1. Ajuste a connection string em:

```text
Back-end/RecsServer/appsettings.json
```

2. Execute:

```bash
cd Back-end/RecsServer
dotnet restore
dotnet run
```

3. API disponível em:

```text
http://localhost:5079
```

4. Swagger:

```text
http://localhost:5079/swagger
```

### 4. Front-end

1. Em outro terminal, execute:

```bash
cd Front-end/recs-client
npm install
npm run dev
```

2. Aplicação disponível em:

```text
http://localhost:5173
```

Observação: o front-end esta configurado para consumir a API em `http://localhost:5079/api`.

## Endpoints principais

Pessoa:

- `GET /api/pessoa`
- `POST /api/pessoa`
- `PUT /api/pessoa/{id}`
- `DELETE /api/pessoa/{id}`

Categoria:

- `GET /api/categoria`
- `POST /api/categoria`

Transação:

- `GET /api/transacao`
- `POST /api/transacao`

## Autor

Projeto desenvolvido por Raphael Henrique.