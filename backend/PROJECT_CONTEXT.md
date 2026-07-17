# Projeto: Pizzaria (Backend)

## 🧭 Visão geral

Este documento descreve a arquitetura, endpoints, organização de pastas, versões das bibliotecas, modelagem do banco de dados, validação por schemas (Zod), middlewares e outras informações relevantes do projeto backend da Pizzaria.

---

## 🏛 Arquitetura (padrão usado)

- Rotas -> Controllers -> Services -> (Prisma) Banco de Dados
  - As rotas recebem a requisição e roteiam para o controller.
  - O controller processa/parâmetriza a requisição e chama os services.
  - Os services contêm a lógica de negócio, comunicam com o banco via Prisma e retornam resultados ao controller.
  - Middlewares tratam autenticação, autorização e validação antes de chegar ao controller.

---

## 🔌 Endpoints (Completo)

### 👤 Usuários

#### POST `/users` — Criar novo usuário
- **Autenticação:** Não requerida
- **Autorização:** Pública
- **Middlewares:** `validateSchema(createUserSchema)`
- **Controller:** `CreateUserController` → **Service:** `CreateUserService`
- **Body:**
  ```json
  {
    "name": "string (min: 3)",
    "email": "string (email válido)",
    "password": "string (min: 8)"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "name": "string",
    "email": "string",
    "role": "STAFF",
    "createdAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `400`: Usuário já existente / Dados inválidos
  - `400`: Erros de validação (nome < 3, email inválido, password < 8)

#### POST `/session` — Autenticar usuário (login)
- **Autenticação:** Não requerida
- **Autorização:** Pública
- **Middlewares:** `validateSchema(authUserSchema)`
- **Controller:** `AuthUserController` → **Service:** `AuthUserService`
- **Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "name": "string",
    "email": "string",
    "role": "STAFF | ADMIN",
    "token": "JWT token (expires in 30d)"
  }
  ```
- **Erros:**
  - `400`: Email ou senha inválidos
  - `400`: Usuário não encontrado

#### GET `/me` — Obter dados do usuário autenticado
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`
- **Controller:** `DetailUserController` → **Service:** `DetailUserService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "name": "string",
    "email": "string",
    "role": "STAFF | ADMIN",
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido

---

### 📂 Categorias

#### POST `/category` — Criar nova categoria
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Apenas Admin
- **Middlewares:** `isAutenticated`, `isAdmin`, `validateSchema(createCategorySchema)`
- **Controller:** `CreateCategoryController` → **Service:** `CreateCategoryService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Body:**
  ```json
  {
    "name": "string (min: 3)"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "name": "string",
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `401`: Usuário não é admin
  - `400`: Nome < 3 caracteres

#### GET `/category` — Listar todas as categorias
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`
- **Controller:** `ListCategoryController` → **Service:** `ListCategoryService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Response (200):**
  ```json
  [
    {
      "id": "uuid",
      "name": "string",
      "createdAt": "ISO 8601 datetime",
      "updatedAt": "ISO 8601 datetime"
    },
    ...
  ]
  ```
- **Erros:**
  - `401`: Token ausente ou inválido

---

### 🍕 Produtos

#### POST `/product` — Criar novo produto
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Apenas Admin
- **Middlewares:** `isAutenticated`, `isAdmin`, `upload.single('file')`, `validateSchema(createProductSchema)`
- **Controller:** `CreateProductController` → **Service:** `CreateProductService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  Content-Type: multipart/form-data
  ```
- **Body (form-data):**
  ```
  name: string (min: 1)
  price: string (convertido para integer positivo)
  description: string (min: 1)
  category_id: string (UUID da categoria)
  file: file (imagem - obrigatória)
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "name": "string",
    "price": "integer",
    "description": "string",
    "banner": "string (URL cloudinary)",
    "category_id": "uuid",
    "disabled": false,
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `401`: Usuário não é admin
  - `400`: Arquivo de imagem não enviado
  - `400`: Dados inválidos ou missing

#### GET `/products` — Listar produtos
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(listProductSchema)`
- **Controller:** `ListProductController` → **Service:** `ListProductService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  disabled: "true" | "false" (opcional, padrão: false)
  ```
- **Response (200):**
  ```json
  [
    {
      "id": "uuid",
      "name": "string",
      "price": "integer",
      "description": "string",
      "banner": "string (URL)",
      "category_id": "uuid",
      "disabled": false,
      "createdAt": "ISO 8601 datetime",
      "updatedAt": "ISO 8601 datetime"
    },
    ...
  ]
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: Query params inválidos

#### GET `/category/product` — Listar produtos por categoria
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(listProductByCategorySchema)`
- **Controller:** `ListProductByCategoryController` → **Service:** `ListProductByCategoryService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  category_id: uuid (obrigatório)
  ```
- **Response (200):**
  ```json
  [
    {
      "id": "uuid",
      "name": "string",
      "price": "integer",
      "description": "string",
      "banner": "string (URL)",
      "category_id": "uuid",
      "disabled": false,
      "createdAt": "ISO 8601 datetime",
      "updatedAt": "ISO 8601 datetime"
    },
    ...
  ]
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: category_id ausente ou inválido

#### DELETE `/product` — Deletar produto
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Apenas Admin
- **Middlewares:** `isAutenticated`, `isAdmin`
- **Controller:** `DeleteProductControlle` → **Service:** `DeleteProductService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  product_id: uuid (obrigatório)
  ```
- **Response (200):**
  ```json
  {
    "message": "Produto deletado com sucesso"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `401`: Usuário não é admin
  - `404`: Produto não encontrado

---

### 📋 Pedidos (Orders)

#### POST `/order` — Criar novo pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(createOrderSchema)`
- **Controller:** `CreateOrderController` → **Service:** `CreateOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Body:**
  ```json
  {
    "table": "integer (positivo)",
    "name": "string (min: 1)"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "table": "integer",
    "status": false,
    "draft": true,
    "name": "string",
    "createdAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: Dados inválidos

#### GET `/orders` — Listar todos os pedidos
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`
- **Controller:** `ListOrdersController` → **Service:** `ListOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Response (200):**
  ```json
  [
    {
      "id": "uuid",
      "table": "integer",
      "status": "boolean",
      "draft": "boolean",
      "name": "string | null",
      "createdAt": "ISO 8601 datetime",
      "updatedAt": "ISO 8601 datetime",
      "items": [
        {
          "id": "uuid",
          "amount": "integer",
          "product": {
            "id": "uuid",
            "name": "string",
            "price": "integer",
            "description": "string",
            "banner": "string"
          }
        }
      ]
    },
    ...
  ]
  ```
- **Erros:**
  - `401`: Token ausente ou inválido

#### POST `/order/add` — Adicionar item ao pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(addItemSchema)`
- **Controller:** `AddItemController` → **Service:** `AddItemOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Body:**
  ```json
  {
    "order_id": "uuid",
    "product_id": "uuid",
    "amount": "integer (positivo)"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "amount": "integer",
    "order_id": "uuid",
    "product_id": "uuid",
    "createdAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: order_id, product_id ou amount inválidos
  - `404`: Pedido ou produto não encontrado

#### DELETE `/order/remove` — Remover item do pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(removeItemSchema)`
- **Controller:** `RemoveItemOrderController` → **Service:** `RemoveItemOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  item_id: uuid (obrigatório)
  ```
- **Response (200):**
  ```json
  {
    "message": "Item removido com sucesso"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: item_id ausente ou inválido
  - `404`: Item não encontrado

#### GET `/order/detail` — Obter detalhes do pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(detailOrderSchema)`
- **Controller:** `DetailOrderController` → **Service:** `DetailOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  order_id: uuid (obrigatório)
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "table": "integer",
    "status": "boolean",
    "draft": "boolean",
    "name": "string | null",
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime",
    "items": [
      {
        "id": "uuid",
        "amount": "integer",
        "product": {
          "id": "uuid",
          "name": "string",
          "price": "integer",
          "description": "string",
          "banner": "string"
        }
      }
    ]
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: order_id ausente ou inválido
  - `404`: Pedido não encontrado

#### PUT `/order/send` — Enviar pedido (mudar status para enviado)
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(SendOrderSchema)`
- **Controller:** `SendOderController` → **Service:** `SendOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Body:**
  ```json
  {
    "order_id": "uuid",
    "name": "string (min: 1)"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "table": "integer",
    "status": true,
    "draft": false,
    "name": "string",
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: order_id ou name inválidos
  - `404`: Pedido não encontrado

#### PUT `/order/finish` — Finalizar pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(FinishOrderSchema)`
- **Controller:** `FinishOrderController` → **Service:** `FinishOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Body:**
  ```json
  {
    "order_id": "uuid"
  }
  ```
- **Response (200):**
  ```json
  {
    "id": "uuid",
    "table": "integer",
    "status": false,
    "draft": false,
    "name": "string",
    "createdAt": "ISO 8601 datetime",
    "updatedAt": "ISO 8601 datetime"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: order_id inválido
  - `404`: Pedido não encontrado

#### DELETE `/order` — Deletar pedido
- **Autenticação:** Requerida (JWT Bearer Token)
- **Autorização:** Qualquer usuário autenticado
- **Middlewares:** `isAutenticated`, `validateSchema(DeleteOrderSchema)`
- **Controller:** `DeleteOrderController` → **Service:** `DeleteOrderService`
- **Headers:**
  ```
  Authorization: Bearer <JWT_TOKEN>
  ```
- **Query Params:**
  ```
  order_id: uuid (obrigatório)
  ```
- **Response (200):**
  ```json
  {
    "message": "Pedido deletado com sucesso"
  }
  ```
- **Erros:**
  - `401`: Token ausente ou inválido
  - `400`: order_id ausente ou inválido
  - `404`: Pedido não encontrado

> **Observação:** as rotas e middlewares estão definidas em [src/routes.ts](src/routes.ts).

---

## 📁 Organização de pastas (completo)

```
src/
├── controllers/            # Controllers por recurso
│   ├── user/
│   │   ├── CreateUserController.ts       # Criar novo usuário
│   │   ├── AuthUserController.ts         # Autenticar usuário (login)
│   │   └── DetailUserController.ts       # Obter dados do usuário autenticado
│   ├── category/
│   │   ├── CreateCategoryController.ts   # Criar categoria
│   │   └── ListCategoryController.ts     # Listar categorias
│   ├── product/
│   │   ├── CreateProductController.ts    # Criar produto (com upload)
│   │   ├── ListProductController.ts      # Listar produtos
│   │   ├── ListProductByCategoryController.ts  # Listar por categoria
│   │   └── DeleteProductController.ts    # Deletar produto
│   └── order/
│       ├── CreateOrderController.ts      # Criar pedido
│       ├── ListOrdersController.ts       # Listar pedidos
│       ├── AddItemOrderController.ts     # Adicionar item
│       ├── RemoveItemOrderController.ts  # Remover item
│       ├── DetailOrderController.ts      # Detalhes do pedido
│       ├── SendOrderController.ts        # Enviar pedido
│       ├── FinishOrderController.ts      # Finalizar pedido
│       └── DeleteOrderController.ts      # Deletar pedido
│
├── services/               # Lógica de negócio
│   ├── user/
│   │   ├── CreateUserService.ts
│   │   ├── AuthUserService.ts
│   │   └── DetailUserService.ts
│   ├── category/
│   │   ├── CreateCategoryService.ts
│   │   └── ListCategoryService.ts
│   ├── product/
│   │   ├── CreateProductService.ts
│   │   ├── ListProductService.ts
│   │   ├── ListProductByCategoryService.ts
│   │   └── DeleteProductService.ts
│   └── order/
│       ├── CreateOrderService.ts
│       ├── ListOrderService.ts
│       ├── AddItemOrderService.ts
│       ├── RemoveItemOrderService.ts
│       ├── DetailOrderService.ts
│       ├── SendOrderService.ts
│       ├── FinishOrderService.ts
│       └── DeleteOrderService.ts
│
├── schemas/                # Validações com Zod
│   ├── userSchema.ts       # Schemas: createUserSchema, authUserSchema
│   ├── categorySchema.ts   # Schema: createCategorySchema
│   ├── productShema.ts     # Schemas: createProductSchema, listProductSchema, listProductByCategorySchema
│   └── orderSchema.ts      # Schemas: createOrderSchema, addItemSchema, removeItemSchema, detailOrderSchema, SendOrderSchema, FinishOrderSchema, DeleteOrderSchema
│
├── middlewares/            # Middlewares
│   ├── validateSchema.ts   # Valida body, query e params com Zod
│   ├── isAutenticated.ts   # Verifica JWT token
│   └── isAdmin.ts          # Verifica se usuário é admin
│
├── config/                 # Configurações
│   ├── cloudinary.ts       # Configuração do Cloudinary (upload de imagens)
│   └── multer.ts           # Configuração do Multer (processamento de uploads)
│
├── prisma/
│   └── index.ts            # Inicialização do Prisma Client
│
├── generated/              # Gerado automaticamente pelo Prisma
│   └── prisma/
│       ├── client.ts
│       ├── commonInputTypes.ts
│       ├── enums.ts
│       ├── models.ts
│       ├── browser.ts
│       ├── internal/
│       └── models/
│           ├── Category.ts
│           ├── Item.ts
│           ├── Order.ts
│           ├── Product.ts
│           └── User.ts
│
├── @types/
│   └── express/
│       └── index.d.ts      # Extensão de tipos do Express (adiciona user_id ao Request)
│
├── routes.ts               # Definição de todas as rotas
└── server.ts               # Inicialização do servidor Express
```

---

## 📦 Dependências e versões (extraídas do `package.json`)

- runtime
  - `express` = 5.2.1
  - `@prisma/client` = 7.2.0
  - `@prisma/adapter-pg` = 7.2.0
  - `pg` = 8.16.3
  - `bcryptjs` = 3.0.3
  - `jsonwebtoken` = 9.0.3
  - `zod` = 4.2.1
  - `cors` = 2.8.5
  - `dotenv` = 17.2.3
  - `tsx` = 4.21.0

- dev
  - `prisma` = 7.2.0
  - `typescript` = 5.9.3
  - `@types/express` = 5.0.6
  - `@types/node` = 25.0.3
  - `@types/jsonwebtoken` = 9.0.10
  - `@types/pg` = 8.16.0

---

## 🗄️ Modelagem do Banco (Prisma)

Arquivos: `prisma/schema.prisma`

Modelos principais:

- User
  - id: String (uuid)
  - name: String
  - email: String (unique)
  - password: String (hash)
  - role: Role (enum: STAFF | ADMIN)
  - createdAt, update
  - mapped table: `users`

- Category
  - id, name, createdAt, update
  - relação 1:N → `products`
  - mapped table: `categories`

- Product
  - id, name, price (Int), description, banner, disabled (Boolean)
  - category relation (foreign key `category_id`) (onDelete: Cascade)
  - mapped table: `products`

- Order
  - id, table (Int), status (Boolean), draft (Boolean), name? (opcional)
  - relação 1:N → `items`
  - mapped table: `orders`

- Item
  - id, amount (Int)
  - relation para `order` e `product` por fk (`order_id`, `product_id`) (Cascade)
  - mapped table: `items`

> O client do Prisma é gerado com output para `src/generated/prisma` e o projeto usa `@prisma/adapter-pg` para conectar PostgreSQL via `DATABASE_URL`.

---

## 🔍 Validação (Zod)

Arquivos: [src/schemas/](src/schemas/)

**Padrão:** cada schema valida um objeto `{ body, query, params }` e o middleware `validateSchema` chama `schema.parseAsync({ body, query, params })`.

**Response de erro:** quando a validação falha, `validateSchema` responde `400` com:
```json
{
  "error": "Erro na Validação",
  "details": [
    { "campo": "<campo>", "mensagem": "<mensagem>" },
    ...
  ]
}
```

**Schemas disponíveis:**

| Arquivo | Schema | Validações |
|---------|--------|-----------|
| `userSchema.ts` | `createUserSchema` | `name` (min: 3), `email` (válido), `password` (min: 8) |
| `userSchema.ts` | `authUserSchema` | `email` (válido), `password` (obrigatória) |
| `categorySchema.ts` | `createCategorySchema` | `name` (min: 3) |
| `productShema.ts` | `createProductSchema` | `name` (min: 1), `price` (convertido int), `description` (min: 1), `category_id` (UUID) |
| `productShema.ts` | `listProductSchema` | `disabled` (opcional, string boolean) |
| `productShema.ts` | `listProductByCategorySchema` | `category_id` (UUID obrigatório) |
| `orderSchema.ts` | `createOrderSchema` | `table` (int positivo), `name` (min: 1) |
| `orderSchema.ts` | `addItemSchema` | `order_id` (UUID), `product_id` (UUID), `amount` (int positivo) |
| `orderSchema.ts` | `removeItemSchema` | `item_id` (UUID, query param) |
| `orderSchema.ts` | `detailOrderSchema` | `order_id` (UUID, query param) |
| `orderSchema.ts` | `SendOrderSchema` | `order_id` (UUID), `name` (min: 1) |
| `orderSchema.ts` | `FinishOrderSchema` | `order_id` (UUID) |
| `orderSchema.ts` | `DeleteOrderSchema` | `order_id` (UUID, query param) |

---

## 🔐 Autenticação & Autorização

- Autenticação: JWT
  - `AuthUserService` gera token com `jsonwebtoken.sign` usando `process.env.JWT_SECRET` e `subject` com `user.id`, `expiresIn: 30d`.
  - `isAutenticated` verifica `Authorization` header, valida o token e coloca `req.user_id = sub` (payload subject).

- Autorização (admin):
  - `isAdmin` lê `req.user_id`, busca usuário no banco e confere `user.role === "ADMIN"`. Em caso negativo retorna `401`.

---

## ⚠️ Tratamento de erros

- `validateSchema` converte `ZodError` em `400` com detalhes das issues.
- `server.ts` possui um middleware global de erro que retorna `400` para `Error` e `500` para erros não previstos.
- Serviços lançam `Error` quando há validações de negócio (ex.: usuário já existe, credenciais inválidas). Estes são capturados pelo handler global e transformados em `400` com a mensagem.

---

## 🧩 Tipos/Extensões

- `src/@types/express/index.d.ts` extende `Express.Request` para incluir `user_id: string`.

---

## 🔧 Variáveis de ambiente esperadas

- `DATABASE_URL` — string de conexão PostgreSQL
- `JWT_SECRET` — segredo para assinatura de JWT
- `PORT` — porta do servidor

---

## ✅ Observações & Pontos de atenção

- Certifique-se de que as migrations do Prisma estejam aplicadas antes de rodar a aplicação.
- A senha é armazenada como hash via `bcryptjs` (salt 8 no `CreateUserService`).
- O `AuthUserService` retorna campos específicos do usuário e o token JWT (não retorna a senha).
- Revisar tratamento de status em middlewares (algumas respostas retornam `401` em vez de `403` para autorização).

---

## 📎 Links Úteis / Arquivos Principais

- `src/routes.ts`
- `src/server.ts`
- `src/middlewares/validateSchema.ts`
- `src/middlewares/isAutenticated.ts`
- `src/middlewares/isAdmin.ts`
- `src/schemas/*.ts`
- `prisma/schema.prisma`

---

Se quiser, eu posso:
- adicionar exemplos de request/response para cada endpoint (curl/Postman),
- gerar um diagrama ER a partir do `schema.prisma`, ou
- expandir o documento com guias de execução (setup local, comandos úteis).

---

*Documento gerado automaticamente a partir do código-fonte presente no repositório.*
