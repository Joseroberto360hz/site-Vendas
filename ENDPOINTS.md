# 📡 ENDPOINTS DA API

Base URL: `http://localhost:3001/api`

---

## 1️⃣ Criar Nova Venda

**Método:** `POST`  
**URL:** `/api/vendas`  
**Content-Type:** `application/json`

### Request Body:
```json
{
  "nomeVendedor": "José",
  "nomeCliente": "João Silva",
  "quantidade": 10,
  "localizacao": "São Paulo"
}
```

### Response Sucesso (201):
```json
{
  "mensagem": "Venda registrada com sucesso!",
  "venda": {
    "id": 1,
    "nomevendedor": "José",
    "nomecliente": "João Silva",
    "quantidade": 10,
    "localizacao": "São Paulo",
    "datavenda": "2026-04-04T10:30:00.000Z",
    "createdAt": "2026-04-04T10:30:00.000Z",
    "updatedAt": "2026-04-04T10:30:00.000Z"
  }
}
```

### Response Erro (400):
```json
{
  "erro": "Todos os campos são obrigatórios"
}
```

---

## 2️⃣ Listar Todas as Vendas

**Método:** `GET`  
**URL:** `/api/vendas`

### Response Sucesso (200):
```json
{
  "vendas": [
    {
      "id": 1,
      "nomevendedor": "José",
      "nomecliente": "João Silva",
      "quantidade": 10,
      "localizacao": "São Paulo",
      "datavenda": "2026-04-04T10:30:00.000Z"
    },
    {
      "id": 2,
      "nomevendedor": "Carlos",
      "nomecliente": "Pedro Costa",
      "quantidade": 8,
      "localizacao": "Rio de Janeiro",
      "datavenda": "2026-04-04T11:15:00.000Z"
    }
  ],
  "ranking": [
    {
      "nomeVendedor": "José",
      "totalVendido": 10,
      "vendas": [...]
    },
    {
      "nomeVendedor": "Carlos",
      "totalVendido": 8,
      "vendas": [...]
    }
  ]
}
```

---

## 3️⃣ Obter Ranking de Vendedores

**Método:** `GET`  
**URL:** `/api/ranking`

### Response Sucesso (200):
```json
[
  {
    "posicao": 1,
    "nomeVendedor": "José",
    "totalVendido": 15,
    "quantidadeVendas": 2
  },
  {
    "posicao": 2,
    "nomeVendedor": "Carlos",
    "totalVendido": 8,
    "quantidadeVendas": 1
  },
  {
    "posicao": 3,
    "nomeVendedor": "Maria",
    "totalVendido": 5,
    "quantidadeVendas": 1
  }
]
```

---

## 4️⃣ Obter Venda por ID

**Método:** `GET`  
**URL:** `/api/vendas/:id`

Exemplo: `/api/vendas/1`

### Response Sucesso (200):
```json
{
  "id": 1,
  "nomevendedor": "José",
  "nomecliente": "João Silva",
  "quantidade": 10,
  "localizacao": "São Paulo",
  "datavenda": "2026-04-04T10:30:00.000Z",
  "createdAt": "2026-04-04T10:30:00.000Z",
  "updatedAt": "2026-04-04T10:30:00.000Z"
}
```

### Response Erro (404):
```json
{
  "erro": "Venda não encontrada"
}
```

---

## 5️⃣ Atualizar Venda

**Método:** `PUT`  
**URL:** `/api/vendas/:id`  
**Content-Type:** `application/json`

Exemplo: `/api/vendas/1`

### Request Body:
```json
{
  "nomeVendedor": "José Silva",
  "nomeCliente": "João Santos",
  "quantidade": 12,
  "localizacao": "Campinas"
}
```

### Response Sucesso (200):
```json
{
  "mensagem": "Venda atualizada com sucesso!",
  "venda": {
    "id": 1,
    "nomevendedor": "José Silva",
    "nomecliente": "João Santos",
    "quantidade": 12,
    "localizacao": "Campinas",
    "updatedAt": "2026-04-04T12:45:00.000Z"
  }
}
```

---

## 6️⃣ Deletar Venda

**Método:** `DELETE`  
**URL:** `/api/vendas/:id`

Exemplo: `/api/vendas/1`

### Response Sucesso (200):
```json
{
  "mensagem": "Venda deletada com sucesso!"
}
```

### Response Erro (404):
```json
{
  "erro": "Venda não encontrada"
}
```

---

## 🧪 Testando com cURL

### Criar Venda:
```bash
curl -X POST http://localhost:3001/api/vendas \
  -H "Content-Type: application/json" \
  -d '{
    "nomeVendedor": "José",
    "nomeCliente": "João Silva",
    "quantidade": 10,
    "localizacao": "São Paulo"
  }'
```

### Listar Todas:
```bash
curl http://localhost:3001/api/vendas
```

### Obter Ranking:
```bash
curl http://localhost:3001/api/ranking
```

### Deletar:
```bash
curl -X DELETE http://localhost:3001/api/vendas/1
```

---

## 🧪 Testando com Postman

1. Abra Postman
2. Crie uma nova requisição
3. Selecione o método (POST, GET, PUT, DELETE)
4. Cole a URL: `http://localhost:3001/api/vendas`
5. Para POST/PUT: Vá para "Body" → "raw" → "JSON" e cole o JSON
6. Clique "Send"

---

## 📝 Códigos HTTP

| Código | Significado |
|--------|-------------|
| 200 | ✅ OK - Sucesso |
| 201 | ✅ Created - Criado com sucesso |
| 400 | ❌ Bad Request - Dados inválidos |
| 404 | ❌ Not Found - Não encontrado |
| 500 | ❌ Server Error - Erro no servidor |

---

## 🔍 Validações

- **nomeVendedor**: Obrigatório
- **nomeCliente**: Obrigatório
- **quantidade**: Obrigatório, deve ser um número inteiro > 0
- **localizacao**: Obrigatório

Se algum campo estiver faltando ou com valor inválido, a API retora erro 400.
