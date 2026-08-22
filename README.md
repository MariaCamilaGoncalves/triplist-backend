# ✈️ TripList — Backend (API)

API REST para o TripList, aplicativo de planejamento de viagens. Gerencia
usuários, viagens, dias de roteiro e lugares a visitar.

Este repositório contém o **backend**, consumido pelo
[triplist (frontend)](#) via `fetch`.

> Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento Web
> Adaptado a partir da estrutura em camadas do projeto anterior (WishList).

---

## 🚀 Tecnologias

- [Node.js](https://nodejs.org/) (ES Modules)
- [Express 5](https://expressjs.com/)
- [`node:sqlite`](https://nodejs.org/api/sqlite.html) — módulo nativo do
  Node para SQLite (sem dependências externas de banco)
- [cors](https://www.npmjs.com/package/cors) — libera o consumo pelo front

---

## 🏗️ Arquitetura

Organização em camadas, separando responsabilidades:

```
src/
├── database/
│   └── db.js              # conexão + schema do banco SQLite
├── models/                 # acesso direto ao banco (queries SQL)
│   ├── user.js
│   ├── trip.js
│   ├── day.js
│   └── place.js
├── services/                # regras de negócio e validações
│   ├── userService.js
│   ├── tripService.js
│   ├── dayService.js
│   └── placeService.js
├── controllers/              # ponte entre requisição HTTP e o service
│   ├── userController.js
│   ├── tripController.js
│   ├── dayController.js
│   └── placeController.js
├── routes/                    # definição das rotas Express
│   ├── users.js
│   ├── login.js
│   ├── trips.js
│   ├── tripDays.js
│   ├── days.js
│   ├── dayPlaces.js
│   └── places.js
├── middleware/
│   ├── logger.js             # log de todas as requisições
│   └── errorHandler.js        # tratamento centralizado de erros
├── app.js                      # configuração do Express
└── server.js                    # ponto de entrada (sobe o servidor)
```

**Fluxo de uma requisição**: `Route → Controller → Service → Model → Banco`

- **Model**: só sabe conversar com o SQLite (queries puras)
- **Service**: valida dados e aplica regras de negócio (ex: "e-mail já
  cadastrado", "senha atual incorreta")
- **Controller**: extrai dados da requisição, chama o service, formata a
  resposta HTTP

---

## 🗂️ Modelo de dados

```
usuarios (users)
  └── viagens (trips)         [1:N — uma viagem pertence a um usuário]
        └── dias (days)         [1:N — um dia pertence a uma viagem]
              └── lugares (places) [1:N — um lugar pertence a um dia]
```

Ao excluir uma viagem, todos os seus dias e lugares são excluídos em
cascata (`ON DELETE CASCADE`). O mesmo vale para excluir um dia — os
lugares dele também somem.

---

## 📡 Endpoints

### Usuários e autenticação
| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/usuarios` | Cadastrar novo usuário |
| `PUT` | `/usuarios/:id` | Atualizar nome, e-mail, foto ou senha |
| `DELETE` | `/usuarios/:id` | Excluir conta |
| `POST` | `/login` | Autenticar (e-mail + senha) |

### Viagens
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/viagens?userId=1` | Listar viagens de um usuário |
| `GET` | `/viagens/:id` | Detalhe de uma viagem |
| `POST` | `/viagens` | Criar viagem |
| `DELETE` | `/viagens/:id` | Excluir viagem (e seus dias/lugares) |

### Dias
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/viagens/:tripId/dias` | Listar dias de uma viagem |
| `POST` | `/viagens/:tripId/dias` | Adicionar dia a uma viagem |
| `GET` | `/dias/:id` | Detalhe de um dia |
| `DELETE` | `/dias/:id` | Excluir dia (e seus lugares) |

### Lugares
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/dias/:dayId/lugares` | Listar lugares de um dia |
| `POST` | `/dias/:dayId/lugares` | Adicionar lugar a um dia |
| `PUT` | `/lugares/:id` | Editar lugar |
| `DELETE` | `/lugares/:id` | Remover lugar |

---

## 📦 Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) 22+ (necessário para o módulo `node:sqlite`)

### Passos

```bash
# clonar o repositório
git clone https://github.com/MariaCamilaGoncalves/triplist-backend.git
cd triplist-backend

# instalar dependências
npm install

# rodar em modo desenvolvimento (reinicia automaticamente ao salvar)
npm run dev
```

A API sobe em `http://localhost:3000`. Acessando a raiz (`/`), você recebe
um JSON com a lista de rotas disponíveis.

O banco SQLite (`banco.db`) é criado automaticamente na primeira execução,
na raiz do projeto — não é necessário nenhum setup manual de banco de dados.

> ⚠️ O módulo `node:sqlite` ainda é experimental no Node.js. É normal ver o
> aviso `ExperimentalWarning: SQLite is an experimental feature` no console
> — isso não afeta o funcionamento da API.

---

## 🔗 Links relacionados

- Repositório do frontend: [https://github.com/MariaCamilaGoncalves/triplist_projeto2.git]
- Protótipo Figma: [https://www.figma.com/proto/uQEtTv0XrOAneIwk0k8SPD/TripList---Projeto2?node-id=2-2&p=f&t=9DBFITbLxv44dVlN-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2&show-proto-sidebar=1]

