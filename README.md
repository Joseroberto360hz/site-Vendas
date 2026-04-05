# 📊 Ranking de Vendas

Um site completo e funcional para gerenciar e acompanhar o ranking de vendas em tempo real.

## ✨ Funcionalidades

✅ **Registrar Vendas** - Adicione seu nome, cliente, quantidade e localização  
✅ **Ranking em Tempo Real** - Veja o ranking dos melhores vendedores  
✅ **Histórico de Vendas** - Visualize todas as vendas registradas  
✅ **API RESTful** - Endpoints completos para integração  
✅ **Banco de Dados MySQL** - Dados persistentes e seguros  
✅ **Interface Moderna** - Design responsivo e intuitivo  
✅ **Deletar Vendas** - Remova vendas com um clique  

## 🚀 Quick Start

### 1️⃣ Preparar o Banco de Dados

**Abra seu MySQL e execute:**

```sql
CREATE DATABASE ranking_vendas;
```

Pronto! O backend vai criar a tabela automaticamente.

### 2️⃣ Verificar Credenciais

Abra o arquivo `backend/config/database.js` e ajuste se necessário:

```javascript
const sequelize = new Sequelize('ranking_vendas', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});
```

### 3️⃣ Instalar Dependências

```bash
npm install
```

### 4️⃣ Iniciar o Servidor

```bash
npm start
```

Ou com auto-reload:

```bash
npm run dev
```

### 5️⃣ Acessar o Site

Abra seu navegador em: **http://localhost:3001**

## 📋 O que Registrar

Ao adicionar uma venda, você precisa informar:

1. **Seu Nome** - Nome do vendedor
2. **Nome do Cliente** - Pessoa que você vendeu
3. **Quantidade Vendida** - Quantos itens foram vendidos
4. **Localização** - Para onde você vendeu

## 📊 Estrutura de Dados

### Tabela `vendas` no MySQL

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | INT | ID único |
| nomevendedor | VARCHAR | Seu nome |
| nomecliente | VARCHAR | Nome do cliente |
| quantidade | INT | Quantidade de itens |
| localizacao | VARCHAR | Local da venda |
| datavenda | DATETIME | Data/hora da venda |

## 🔗 Endpoints da API

### Criar Venda
```bash
POST http://localhost:3001/api/vendas
Content-Type: application/json

{
  "nomeVendedor": "José",
  "nomeCliente": "João Silva",
  "quantidade": 10,
  "localizacao": "São Paulo"
}
```

### Listar Todas as Vendas
```bash
GET http://localhost:3001/api/vendas
```

### Obter Ranking
```bash
GET http://localhost:3001/api/ranking
```

### Deletar Venda
```bash
DELETE http://localhost:3001/api/vendas/:id
```

## 📁 Estrutura do Projeto

```
site-Vendas/
├── backend/
│   ├── config/
│   │   └── database.js          # Conexão MySQL
│   ├── models/
│   │   └── Venda.js             # Modelo de dados
│   ├── routes/
│   │   └── vendas.js            # Rotas da API
│   ├── controllers/
│   │   └── vendaController.js   # Lógica da API
│   └── server.js                # Servidor principal
├── frontend/
│   ├── index.html               # HTML
│   ├── style.css                # CSS
│   └── script.js                # JavaScript
├── package.json
├── DATABASE.md                  # Instruções do banco
└── README.md                    # Este arquivo
```

## 🛠️ Tecnologias

- **Backend:** Node.js + Express
- **Frontend:** HTML5 + CSS3 + JavaScript
- **Banco de Dados:** MySQL
- **ORM:** Sequelize
- **CORS:** Habilitado para requisições seguras

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
npm install
```

### Erro: "Connection to database failed"
- Verifique se MySQL está rodando
- Confirme as credenciais
- Crie o banco com: `CREATE DATABASE ranking_vendas;`

### Porta 3001 já em uso
```bash
# Altere a porta em backend/server.js
const PORT = 3002; // Use outra porta
```

### CORS error
- Frontend e backend já estão configurados para CORS
- Certifique-se que ambos estão rodando nas portas corretas

## 📝 Exemplo de Uso

1. **Abra** http://localhost:3001
2. **Preencha o formulário:**
   - Nome: José
   - Cliente: João Silva
   - Quantidade: 10
   - Localização: São Paulo
3. **Clique em "Adicionar Venda"**
4. **Veja o ranking atualizar em tempo real**

## 📞 Suporte

Se encontrar problemas:

1. Verifique o console do navegador (F12)
2. Verifique o terminal do backend
3. Confirme que MySQL está rodando
4. Verifique as credenciais do banco

## 📄 Arquivo DATABASE.md

Para mais detalhes sobre configuração do banco, consulte o arquivo `DATABASE.md`

---

**Desenvolvido com ❤️ para otimizar vendas!**
