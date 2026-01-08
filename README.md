# teamTasks

![Status](https://img.shields.io/badge/status-finalizado-brightgreen)

Um sistema de gerenciamento de tarefas para equipes, desenvolvido como parte de um desafio proposto pela Rocketseat.

## 🚀 Sobre o Projeto

O `teamTasks` é uma aplicação back-end construída em Node.js que permite a criação, organização e acompanhamento de tarefas dentro de uma equipe. O objetivo é centralizar as atividades e facilitar a colaboração entre os membros.

## ✨ Funcionalidades

-   [x] Criação de usuários e equipes.
-   [x] Autenticação de usuários.
-   [x] Criação, listagem, atualização e exclusão de tarefas (CRUD).
-   [x] Atribuição de tarefas a usuários específicos.
-   [x] Acompanhamento do status das tarefas (ex: pendente, em andamento, concluída).

## 🛠️ Tecnologias Utilizadas

As seguintes tecnologias foram utilizadas no desenvolvimento do projeto:

-   **[Node.js](https://nodejs.org/en/)**
-   **[Express.js](https://expressjs.com/pt-br/)**
-   **Banco de Dados** (PostgreSQL)
-   **ORM** (Prisma)

## ⚙️ Como Executar

Siga os passos abaixo para executar o projeto localmente:

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd teamTasks
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    -   Renomeie o arquivo `.env.example` para `.env`.
    -   Preencha as variáveis necessárias, como as credenciais do banco de dados.

4.  **Execute as migrações do banco de dados:**
    ```bash
    npm run migrate 
    ```

5.  **Inicie a aplicação:**
    ```bash
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:3333` (ou a porta configurada).

## 📄 Documentação da API

A seguir, estão os endpoints disponíveis na aplicação:

### Usuários

-   **`POST /users`**: Cria um novo usuário.
    -   **Corpo da Requisição:**
        ```json
        {
            "name": "string",
            "email": "string",
            "password": "string",
            "role": "admin | member"
        }
        ```

### Sessões

-   **`POST /sessions`**: Autentica um usuário e retorna um token JWT.
    -   **Corpo da Requisição:**
        ```json
        {
            "email": "string",
            "password": "string"
        }
        ```

### Equipes

-   **`POST /teams`**: Cria uma nova equipe. (Requer autenticação de administrador)
-   **`GET /teams`**: Lista todas as equipes. (Requer autenticação de administrador)
-   **`PUT /teams/:id`**: Atualiza uma equipe. (Requer autenticação de administrador)
-   **`DELETE /teams/:id`**: Exclui uma equipe. (Requer autenticação de administrador)

### Membros da Equipe

-   **`POST /team-members`**: Adiciona um membro a uma equipe. (Requer autenticação de administrador)
-   **`DELETE /team-members/:id`**: Remove um membro de uma equipe. (Requer autenticação de administrador)
-   **`GET /team-members/:team_id/show`**: Lista todos os membros de uma equipe. (Requer autenticação de administrador ou membro)

### Tarefas

-   **`POST /tasks`**: Cria uma nova tarefa. (Requer autenticação de administrador ou membro)
-   **`GET /tasks`**: Lista todas as tarefas. (Requer autenticação de administrador ou membro)
-   **`PUT /tasks/:id`**: Atualiza uma tarefa. (Requer autenticação de administrador ou membro)
-   **`DELETE /tasks/:id`**: Exclui uma tarefa. (Requer autenticação de administrador ou membro)
-   **`PATCH /tasks/:id/status`**: Atualiza o status de uma tarefa. (Requer autenticação de administrador ou membro)
-   **`GET /tasks/status`**: Filtra tarefas por status. (Requer autenticação de administrador ou membro)
-   **`GET /tasks/priority`**: Filtra tarefas por prioridade. (Requer autenticação de administrador ou membro)

### Histórico de Tarefas

-   **`GET /task-history/:taskId/history`**: Obtém o histórico de uma tarefa. (Requer autenticação de administrador ou membro)

---

<p align="center">
  Feito por <strong>Pollyana Valverde</strong>, com proposta da <strong>Rocketseat</strong>.
</p>