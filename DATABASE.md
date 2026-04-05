# 📊 INSTRUÇÕES DO BANCO DE DADOS MySQL

## 1️⃣ CRIAR BANCO DE DADOS

Execute este comando no MySQL (via MySQL Workbench, phpMyAdmin ou terminal):

```sql
CREATE DATABASE ranking_vendas;
```

## 2️⃣ CRIAR TABELA DE VENDAS

```sql
USE ranking_vendas;

CREATE TABLE vendas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomevendedor VARCHAR(255) NOT NULL,
    nomecliente VARCHAR(255) NOT NULL,
    quantidade INT NOT NULL,
    localizacao VARCHAR(255) NOT NULL,
    datavenda DATETIME DEFAULT CURRENT_TIMESTAMP,
    datavenda_updated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nomevendedor (nomevendedor),
    INDEX idx_datavenda (datavenda)
);
```

## 3️⃣ CONFIGURAR CREDENCIAIS MySQL

**Arquivo:** `backend/config/database.js`

```javascript
const sequelize = new Sequelize('ranking_vendas', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});
```

**Padrão:**
- **Database:** ranking_vendas
- **Username:** root
- **Password:** root
- **Host:** localhost
- **Port:** 3306

⚠️ Se suas credenciais são diferentes, edite o arquivo `backend/config/database.js`

## 4️⃣ DADOS NA TABELA `vendas`

Cada venda contém:

| Campo | Tipo | Descrição |
|-------|------|----------|
| id | INT | ID único (auto-incremento) |
| nomevendedor | VARCHAR(255) | Seu nome (vendedor) |
| nomecliente | VARCHAR(255) | Nome da pessoa que você vendeu |
| quantidade | INT | Quantos itens foram vendidos |
| localizacao | VARCHAR(255) | Para onde você vendeu |
| datavenda | DATETIME | Data e hora da venda (automática) |
| createdAt | DATETIME | Data de criação (automática) |
| updatedAt | DATETIME | Data de atualização (automática) |

## 5️⃣ EXEMPLO DE DADOS

```sql
INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao)
VALUES ('José', 'João Silva', 10, 'São Paulo');

INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao)
VALUES ('José', 'Maria Santos', 5, 'Rio de Janeiro');

INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao)
VALUES ('Carlos', 'Pedro Costa', 8, 'Belo Horizonte');
```

## 6️⃣ VERIFICAR DADOS

```sql
SELECT * FROM vendas;
```

## 7️⃣ ENDPOINTS DA API

### Criar Venda
```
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
```
GET http://localhost:3001/api/vendas
```

### Obter Ranking de Vendedores
```
GET http://localhost:3001/api/ranking
```

### Obter Venda por ID
```
GET http://localhost:3001/api/vendas/:id
```

### Atualizar Venda
```
PUT http://localhost:3001/api/vendas/:id
Content-Type: application/json

{
  "nomeVendedor": "José Updated",
  "nomeCliente": "João Silva Updated",
  "quantidade": 15,
  "localizacao": "São Paulo"
}
```

### Deletar Venda
```
DELETE http://localhost:3001/api/vendas/:id
```

## 8️⃣ ESTRUTURA DO PROJETO

```
site-Vendas/
├── backend/
│   ├── config/
│   │   └── database.js          (Configuração do MySQL)
│   ├── models/
│   │   └── Venda.js             (Modelo de Venda)
│   ├── routes/
│   │   └── vendas.js            (Rotas da API)
│   ├── controllers/
│   │   └── vendaController.js   (Lógica da API)
│   └── server.js                (Servidor principal)
├── frontend/
│   ├── index.html               (Página principal)
│   ├── style.css                (Estilos)
│   └── script.js                (Funcionalidades)
└── DATABASE.md                  (Este arquivo)
```

## 9️⃣ COMO INICIAR

1. **Abra um terminal na pasta `site-Vendas`**

2. **Inicie o servidor:**
   ```bash
   node backend/server.js
   ```
   Ou com nodemon (auto-reload):
   ```bash
   npx nodemon backend/server.js
   ```

3. **Acesse no navegador:**
   - Frontend: http://localhost:3001
   - API: http://localhost:3001/api

4. **Pronto!** Agora você pode registrar suas vendas e ver o ranking em tempo real!

## 🔟 DÚVIDAS COMUNS

**P: Erro de conexão com o banco?**
- Verifique se MySQL está rodando
- Confirme as credenciais em `backend/config/database.js`
- Verifique se o banco `ranking_vendas` foi criado

**P: Erro CORS?**
- O backend já está configurado com CORS
- Certifique-se que o frontend e backend estão rodando em portas diferentes

**P: Como conectar via phpMyAdmin?**
- Acesse: http://localhost/phpmyadmin
- Use as mesmas credenciais (root/root)
- Selecione o banco `ranking_vendas`
