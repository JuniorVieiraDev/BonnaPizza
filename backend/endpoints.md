# 📡 Endpoints Completos - Pizzaria Backend

## 🔗 Base URL
```
http://localhost:3000
```

---

## 📋 Índice
1. [Autenticação & Usuários](#autenticação--usuários)
2. [Categorias](#categorias)
3. [Produtos](#produtos)
4. [Pedidos](#pedidos)

---

## Autenticação & Usuários

### 1️⃣ POST `/users` — Criar novo usuário

**Descrição:** Registra um novo usuário no sistema.

**Autenticação:** ❌ Não requerida

**Middlewares:** `validateSchema(createUserSchema)`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha_super_segura_123"
}
```

**Validações:**
- `name`: string, mínimo 3 caracteres
- `email`: formato de email válido
- `password`: string, mínimo 8 caracteres

**Success Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva",
  "email": "joao@example.com",
  "role": "STAFF",
  "createdAt": "2026-01-24T10:30:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Usuário já existe
{
  "error": "Usuário já existente"
}

// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "name",
      "mensagem": "O nome precisa ter no mínimo 3 letras"
    },
    {
      "campo": "password",
      "mensagem": "A senha precisa ter no mínimo 8 caracteres"
    }
  ]
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha_super_segura_123"
  }'
```

---

### 2️⃣ POST `/session` — Autenticar usuário (Login)

**Descrição:** Autentica um usuário e retorna um token JWT.

**Autenticação:** ❌ Não requerida

**Middlewares:** `validateSchema(authUserSchema)`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "joao@example.com",
  "password": "senha_super_segura_123"
}
```

**Validações:**
- `email`: formato de email válido
- `password`: string obrigatória

**Success Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva",
  "email": "joao@example.com",
  "role": "STAFF",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiSm8jbybSaWx2YSIsImVtYWlsIjoiam9hb0BleGFtcGxlLmNvbSIsImlhdCI6MTcwMzQyNDIwMCwiZXhwIjoxNzA2MDI0MjAwLCJzdWIiOiI1NTBlODQwMC1lMjliLTQxZDQtYTcxNi00NDY2NTU0NDAwMDAifQ.SIGNATURE"
}
```

**Token válido por:** 30 dias

**Error Responses:**
```json
// 400 - Credenciais inválidas
{
  "error": "Verifique os campos e tente novamente (email)"
}

// 400 - Senha incorreta
{
  "error": "Verifique os campos e tente novamente (senha)"
}

// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "email",
      "mensagem": "Precisa ser um email"
    }
  ]
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/session \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha_super_segura_123"
  }'
```

---

### 3️⃣ GET `/me` — Obter dados do usuário autenticado

**Descrição:** Retorna os dados do usuário atualmente autenticado.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Middlewares:** `isAutenticated`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:** Nenhum

**Request Body:** Nenhum

**Success Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "João Silva",
  "email": "joao@example.com",
  "role": "STAFF",
  "createdAt": "2026-01-24T10:30:00.000Z",
  "updatedAt": "2026-01-24T10:30:00.000Z"
}
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 401 - Token expirado
{
  "error": "Token expirado"
}
```

**cURL:**
```bash
curl -X GET http://localhost:3000/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## Categorias

### 4️⃣ POST `/category` — Criar nova categoria

**Descrição:** Cria uma nova categoria de produtos. Apenas administradores podem criar categorias.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** ✅ Apenas Admin

**Middlewares:** `isAutenticated`, `isAdmin`, `validateSchema(createCategorySchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Pizzas Doces"
}
```

**Validações:**
- `name`: string, mínimo 3 caracteres

**Success Response (200):**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440111",
  "name": "Pizzas Doces",
  "createdAt": "2026-01-24T11:45:00.000Z",
  "updatedAt": "2026-01-24T11:45:00.000Z"
}
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 401 - Usuário não é admin
{
  "error": "Usuário não tem permissão"
}

// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "name",
      "mensagem": "O nome da categoria precisa ter no mínimo 3 letras"
    }
  ]
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/category \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pizzas Doces"
  }'
```

---

### 5️⃣ GET `/category` — Listar todas as categorias

**Descrição:** Retorna uma lista com todas as categorias disponíveis.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:** Nenhum

**Request Body:** Nenhum

**Success Response (200):**
```json
[
  {
    "id": "660e8400-e29b-41d4-a716-446655440111",
    "name": "Pizzas Doces",
    "createdAt": "2026-01-24T11:45:00.000Z",
    "updatedAt": "2026-01-24T11:45:00.000Z"
  },
  {
    "id": "770e8400-e29b-41d4-a716-446655440222",
    "name": "Pizzas Salgadas",
    "createdAt": "2026-01-24T11:46:00.000Z",
    "updatedAt": "2026-01-24T11:46:00.000Z"
  },
  {
    "id": "880e8400-e29b-41d4-a716-446655440333",
    "name": "Bebidas",
    "createdAt": "2026-01-24T11:47:00.000Z",
    "updatedAt": "2026-01-24T11:47:00.000Z"
  }
]
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}
```

**cURL:**
```bash
curl -X GET http://localhost:3000/category \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## Produtos

### 6️⃣ POST `/product` — Criar novo produto

**Descrição:** Cria um novo produto com upload de imagem. Apenas administradores podem criar produtos.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** ✅ Apenas Admin

**Middlewares:** `isAutenticated`, `isAdmin`, `upload.single('file')`, `validateSchema(createProductSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: multipart/form-data
```

**Request Body (form-data):**
```
name: "Pizza Margherita"
price: "45.50"
description: "Pizza clássica com tomate, mozzarella e manjericão"
category_id: "660e8400-e29b-41d4-a716-446655440111"
file: <imagem.jpg>
```

**Validações:**
- `name`: string, mínimo 1 caractere
- `price`: string (convertida para integer)
- `description`: string, mínimo 1 caractere
- `category_id`: UUID válido
- `file`: arquivo de imagem (obrigatório)

**Success Response (200):**
```json
{
  "id": "990e8400-e29b-41d4-a716-446655440444",
  "name": "Pizza Margherita",
  "price": 4550,
  "description": "Pizza clássica com tomate, mozzarella e manjericão",
  "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567890/pizza_margherita.jpg",
  "category_id": "660e8400-e29b-41d4-a716-446655440111",
  "disabled": false,
  "createdAt": "2026-01-24T12:00:00.000Z",
  "updatedAt": "2026-01-24T12:00:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Arquivo não enviado
{
  "error": "Envie uma imagem"
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 401 - Usuário não é admin
{
  "error": "Usuário não tem permissão"
}

// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "name",
      "mensagem": "O nome do produto é obrigatório"
    }
  ]
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/product \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F "name=Pizza Margherita" \
  -F "price=45.50" \
  -F "description=Pizza clássica com tomate, mozzarella e manjericão" \
  -F "category_id=660e8400-e29b-41d4-a716-446655440111" \
  -F "file=@imagem.jpg"
```

---

### 7️⃣ GET `/products` — Listar produtos

**Descrição:** Retorna uma lista de produtos com opção de filtrar por status (ativo/desativado).

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(listProductSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
disabled: "true" | "false" (opcional, padrão: false)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
[
  {
    "id": "990e8400-e29b-41d4-a716-446655440444",
    "name": "Pizza Margherita",
    "price": 4550,
    "description": "Pizza clássica com tomate, mozzarella e manjericão",
    "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567890/pizza_margherita.jpg",
    "category_id": "660e8400-e29b-41d4-a716-446655440111",
    "disabled": false,
    "createdAt": "2026-01-24T12:00:00.000Z",
    "updatedAt": "2026-01-24T12:00:00.000Z"
  },
  {
    "id": "aa0e8400-e29b-41d4-a716-446655440555",
    "name": "Pizza Pepperoni",
    "price": 5500,
    "description": "Pizza com pepperoni e queijo derretido",
    "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567891/pizza_pepperoni.jpg",
    "category_id": "770e8400-e29b-41d4-a716-446655440222",
    "disabled": false,
    "createdAt": "2026-01-24T12:05:00.000Z",
    "updatedAt": "2026-01-24T12:05:00.000Z"
  }
]
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}
```

**cURL:**
```bash
# Listar produtos ativos (padrão)
curl -X GET "http://localhost:3000/products?disabled=false" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Listar produtos desativados
curl -X GET "http://localhost:3000/products?disabled=true" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 8️⃣ GET `/category/product` — Listar produtos por categoria

**Descrição:** Retorna todos os produtos de uma categoria específica.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(listProductByCategorySchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
category_id: "660e8400-e29b-41d4-a716-446655440111" (obrigatório)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
[
  {
    "id": "990e8400-e29b-41d4-a716-446655440444",
    "name": "Pizza Margherita",
    "price": 4550,
    "description": "Pizza clássica com tomate, mozzarella e manjericão",
    "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567890/pizza_margherita.jpg",
    "category_id": "660e8400-e29b-41d4-a716-446655440111",
    "disabled": false,
    "createdAt": "2026-01-24T12:00:00.000Z",
    "updatedAt": "2026-01-24T12:00:00.000Z"
  }
]
```

**Error Responses:**
```json
// 400 - category_id ausente ou inválido
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "category_id",
      "mensagem": "O ID da categoria é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}
```

**cURL:**
```bash
curl -X GET "http://localhost:3000/category/product?category_id=660e8400-e29b-41d4-a716-446655440111" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 9️⃣ DELETE `/product` — Deletar produto

**Descrição:** Deleta um produto específico. Apenas administradores podem deletar produtos.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** ✅ Apenas Admin

**Middlewares:** `isAutenticated`, `isAdmin`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
product_id: "990e8400-e29b-41d4-a716-446655440444" (obrigatório)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
{
  "message": "Produto deletado com sucesso"
}
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 401 - Usuário não é admin
{
  "error": "Usuário não tem permissão"
}

// 404 - Produto não encontrado
{
  "error": "Produto não encontrado"
}
```

**cURL:**
```bash
curl -X DELETE "http://localhost:3000/product?product_id=990e8400-e29b-41d4-a716-446655440444" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## Pedidos

### 🔟 POST `/order` — Criar novo pedido

**Descrição:** Cria um novo pedido em rascunho (draft: true).

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(createOrderSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "table": 5,
  "name": "João Silva"
}
```

**Validações:**
- `table`: number, inteiro positivo
- `name`: string, mínimo 1 caractere

**Success Response (200):**
```json
{
  "id": "bb0e8400-e29b-41d4-a716-446655440666",
  "table": 5,
  "status": false,
  "draft": true,
  "name": "João Silva",
  "createdAt": "2026-01-24T13:00:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "table",
      "mensagem": "O número da mesa é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/order \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "table": 5,
    "name": "João Silva"
  }'
```

---

### 1️⃣1️⃣ GET `/orders` — Listar todos os pedidos

**Descrição:** Retorna todos os pedidos com seus itens associados.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:** Nenhum

**Request Body:** Nenhum

**Success Response (200):**
```json
[
  {
    "id": "bb0e8400-e29b-41d4-a716-446655440666",
    "table": 5,
    "status": false,
    "draft": true,
    "name": "João Silva",
    "createdAt": "2026-01-24T13:00:00.000Z",
    "updatedAt": "2026-01-24T13:00:00.000Z",
    "items": [
      {
        "id": "cc0e8400-e29b-41d4-a716-446655440777",
        "amount": 2,
        "product": {
          "id": "990e8400-e29b-41d4-a716-446655440444",
          "name": "Pizza Margherita",
          "price": 4550,
          "description": "Pizza clássica com tomate, mozzarella e manjericão",
          "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567890/pizza_margherita.jpg"
        }
      }
    ]
  }
]
```

**Error Responses:**
```json
// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}
```

**cURL:**
```bash
curl -X GET http://localhost:3000/orders \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 1️⃣2️⃣ POST `/order/add` — Adicionar item ao pedido

**Descrição:** Adiciona um item (produto) a um pedido existente.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(addItemSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "order_id": "bb0e8400-e29b-41d4-a716-446655440666",
  "product_id": "990e8400-e29b-41d4-a716-446655440444",
  "amount": 2
}
```

**Validações:**
- `order_id`: string UUID
- `product_id`: string UUID
- `amount`: number, inteiro positivo

**Success Response (200):**
```json
{
  "id": "cc0e8400-e29b-41d4-a716-446655440777",
  "amount": 2,
  "order_id": "bb0e8400-e29b-41d4-a716-446655440666",
  "product_id": "990e8400-e29b-41d4-a716-446655440444",
  "createdAt": "2026-01-24T13:05:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "amount",
      "mensagem": "A quantidade deve ser um número positivo"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Pedido ou produto não encontrado
{
  "error": "Pedido não encontrado"
}
```

**cURL:**
```bash
curl -X POST http://localhost:3000/order/add \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": "bb0e8400-e29b-41d4-a716-446655440666",
    "product_id": "990e8400-e29b-41d4-a716-446655440444",
    "amount": 2
  }'
```

---

### 1️⃣3️⃣ DELETE `/order/remove` — Remover item do pedido

**Descrição:** Remove um item específico de um pedido.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(removeItemSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
item_id: "cc0e8400-e29b-41d4-a716-446655440777" (obrigatório)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
{
  "message": "Item removido com sucesso"
}
```

**Error Responses:**
```json
// 400 - item_id ausente ou inválido
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "item_id",
      "mensagem": "O Item_id é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Item não encontrado
{
  "error": "Item não encontrado"
}
```

**cURL:**
```bash
curl -X DELETE "http://localhost:3000/order/remove?item_id=cc0e8400-e29b-41d4-a716-446655440777" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 1️⃣4️⃣ GET `/order/detail` — Obter detalhes do pedido

**Descrição:** Retorna os detalhes completos de um pedido específico incluindo todos os seus itens.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(detailOrderSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
order_id: "bb0e8400-e29b-41d4-a716-446655440666" (obrigatório)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
{
  "id": "bb0e8400-e29b-41d4-a716-446655440666",
  "table": 5,
  "status": false,
  "draft": true,
  "name": "João Silva",
  "createdAt": "2026-01-24T13:00:00.000Z",
  "updatedAt": "2026-01-24T13:00:00.000Z",
  "items": [
    {
      "id": "cc0e8400-e29b-41d4-a716-446655440777",
      "amount": 2,
      "product": {
        "id": "990e8400-e29b-41d4-a716-446655440444",
        "name": "Pizza Margherita",
        "price": 4550,
        "description": "Pizza clássica com tomate, mozzarella e manjericão",
        "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567890/pizza_margherita.jpg"
      }
    },
    {
      "id": "dd0e8400-e29b-41d4-a716-446655440888",
      "amount": 1,
      "product": {
        "id": "aa0e8400-e29b-41d4-a716-446655440555",
        "name": "Pizza Pepperoni",
        "price": 5500,
        "description": "Pizza com pepperoni e queijo derretido",
        "banner": "https://res.cloudinary.com/dxyz123/image/upload/v1234567891/pizza_pepperoni.jpg"
      }
    }
  ]
}
```

**Error Responses:**
```json
// 400 - order_id ausente ou inválido
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "order_id",
      "mensagem": "O order_id é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Pedido não encontrado
{
  "error": "Pedido não encontrado"
}
```

**cURL:**
```bash
curl -X GET "http://localhost:3000/order/detail?order_id=bb0e8400-e29b-41d4-a716-446655440666" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### 1️⃣5️⃣ PUT `/order/send` — Enviar pedido

**Descrição:** Marca um pedido como enviado (status: true, draft: false) e atualiza o nome do cliente.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(SendOrderSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "order_id": "bb0e8400-e29b-41d4-a716-446655440666",
  "name": "João Silva"
}
```

**Validações:**
- `order_id`: string UUID
- `name`: string, mínimo 1 caractere

**Success Response (200):**
```json
{
  "id": "bb0e8400-e29b-41d4-a716-446655440666",
  "table": 5,
  "status": true,
  "draft": false,
  "name": "João Silva",
  "createdAt": "2026-01-24T13:00:00.000Z",
  "updatedAt": "2026-01-24T13:10:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "order_id",
      "mensagem": "O order_id é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Pedido não encontrado
{
  "error": "Pedido não encontrado"
}
```

**cURL:**
```bash
curl -X PUT http://localhost:3000/order/send \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": "bb0e8400-e29b-41d4-a716-446655440666",
    "name": "João Silva"
  }'
```

---

### 1️⃣6️⃣ PUT `/order/finish` — Finalizar pedido

**Descrição:** Marca um pedido como finalizado (status: false, draft: false).

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(FinishOrderSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "order_id": "bb0e8400-e29b-41d4-a716-446655440666"
}
```

**Validações:**
- `order_id`: string UUID

**Success Response (200):**
```json
{
  "id": "bb0e8400-e29b-41d4-a716-446655440666",
  "table": 5,
  "status": false,
  "draft": false,
  "name": "João Silva",
  "createdAt": "2026-01-24T13:00:00.000Z",
  "updatedAt": "2026-01-24T13:15:00.000Z"
}
```

**Error Responses:**
```json
// 400 - Erro de validação
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "order_id",
      "mensagem": "O order_id é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Pedido não encontrado
{
  "error": "Pedido não encontrado"
}
```

**cURL:**
```bash
curl -X PUT http://localhost:3000/order/finish \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": "bb0e8400-e29b-41d4-a716-446655440666"
  }'
```

---

### 1️⃣7️⃣ DELETE `/order` — Deletar pedido

**Descrição:** Deleta um pedido completo e todos os seus itens associados.

**Autenticação:** ✅ Requerida (JWT Bearer Token)

**Autorização:** Qualquer usuário autenticado

**Middlewares:** `isAutenticated`, `validateSchema(DeleteOrderSchema)`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Query Params:**
```
order_id: "bb0e8400-e29b-41d4-a716-446655440666" (obrigatório)
```

**Request Body:** Nenhum

**Success Response (200):**
```json
{
  "message": "Pedido deletado com sucesso"
}
```

**Error Responses:**
```json
// 400 - order_id ausente ou inválido
{
  "error": "Erro na Validação",
  "details": [
    {
      "campo": "order_id",
      "mensagem": "O order_id é obrigatório"
    }
  ]
}

// 401 - Token ausente ou inválido
{
  "error": "Token não fornecido"
}

// 404 - Pedido não encontrado
{
  "error": "Pedido não encontrado"
}
```

**cURL:**
```bash
curl -X DELETE "http://localhost:3000/order?order_id=bb0e8400-e29b-41d4-a716-446655440666" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 📊 Resumo de Endpoints

| # | Método | Endpoint | Autenticação | Autorização | Descrição |
|---|--------|----------|--------------|-------------|-----------|
| 1 | POST | `/users` | ❌ | Pública | Criar usuário |
| 2 | POST | `/session` | ❌ | Pública | Login (autenticação) |
| 3 | GET | `/me` | ✅ | Qualquer | Dados do usuário |
| 4 | POST | `/category` | ✅ | Admin | Criar categoria |
| 5 | GET | `/category` | ✅ | Qualquer | Listar categorias |
| 6 | POST | `/product` | ✅ | Admin | Criar produto |
| 7 | GET | `/products` | ✅ | Qualquer | Listar produtos |
| 8 | GET | `/category/product` | ✅ | Qualquer | Produtos por categoria |
| 9 | DELETE | `/product` | ✅ | Admin | Deletar produto |
| 10 | POST | `/order` | ✅ | Qualquer | Criar pedido |
| 11 | GET | `/orders` | ✅ | Qualquer | Listar pedidos |
| 12 | POST | `/order/add` | ✅ | Qualquer | Adicionar item |
| 13 | DELETE | `/order/remove` | ✅ | Qualquer | Remover item |
| 14 | GET | `/order/detail` | ✅ | Qualquer | Detalhes do pedido |
| 15 | PUT | `/order/send` | ✅ | Qualquer | Enviar pedido |
| 16 | PUT | `/order/finish` | ✅ | Qualquer | Finalizar pedido |
| 17 | DELETE | `/order` | ✅ | Qualquer | Deletar pedido |

---

## 🔐 Campos de Resposta Comuns

### Status Codes
- `200`: Sucesso
- `400`: Erro de validação ou requisição inválida
- `401`: Não autenticado ou sem autorização
- `404`: Recurso não encontrado
- `500`: Erro interno do servidor

### Estrutura de Erro Padrão
```json
{
  "error": "Mensagem de erro",
  "details": [
    {
      "campo": "nome_do_campo",
      "mensagem": "Descrição do erro"
    }
  ]
}
```

---

## 💡 Dicas Úteis

### Autenticação
1. Faça login em `/session` para obter o token JWT
2. Inclua o token em toda requisição autenticada: `Authorization: Bearer <token>`
3. O token expira em 30 dias

### Upload de Imagens
- Use `multipart/form-data` para criar produtos
- As imagens são enviadas ao Cloudinary automaticamente
- Apenas a URL da imagem é armazenada no banco de dados

### Status de Pedido
- `draft: true` = Pedido em rascunho (não enviado ainda)
- `draft: false, status: true` = Pedido enviado
- `draft: false, status: false` = Pedido finalizado/completado

---

*Última atualização: 24 de janeiro de 2026*
