# 📦 ESTRUTURA COMPLETA DO PROJETO

```
site-Vendas/
│
├── 📁 backend/                          (API & Servidor)
│   ├── 📁 config/
│   │   └── database.js                  (Conexão MySQL com Sequelize)
│   │
│   ├── 📁 models/
│   │   └── Venda.js                     (Schema/Modelo de Dados)
│   │
│   ├── 📁 controllers/
│   │   └── vendaController.js           (Lógica das requisições)
│   │
│   ├── 📁 routes/
│   │   └── vendas.js                    (Endpoints da API)
│   │
│   └── server.js                        (Servidor Express principal)
│
├── 📁 frontend/                         (Interface do Usuário)
│   ├── index.html                       (Página HTML)
│   ├── style.css                        (Estilos & Design)
│   └── script.js                        (Funcionalidades JavaScript)
│
├── 📄 package.json                      (Dependências Node.js)
├── 📄 .gitignore                        (Arquivos a ignorar)
│
├── 📋 Documentação:
│   ├── README.md                        (Guia geral do projeto)
│   ├── QUICK_START.md                   (Iniciar em 5 passos)
│   ├── DATABASE.md                      (Detalhes do banco de dados)
│   ├── ENDPOINTS.md                     (Documentação da API)
│   └── setup-database.sql               (Script SQL para criar banco)
│
└── 📊 Banco de Dados:
    └── ranking_vendas
        └── vendas (tabela)
```

---

## 🗄️ BANCO DE DADOS MySQL

### Tabela: `vendas`

```
┌────────────────┬────────────┬──────────────────────────┐
│ Campo          │ Tipo       │ Descrição                │
├────────────────┼────────────┼──────────────────────────┤
│ id             │ INT        │ ID único (auto-increment)│
│ nomevendedor   │ VARCHAR    │ Seu nome                 │
│ nomecliente    │ VARCHAR    │ Nome do cliente          │
│ quantidade     │ INT        │ Quantos itens vendidos   │
│ localizacao    │ VARCHAR    │ Para onde foi vendido    │
│ datavenda      │ DATETIME   │ Data/hora (automática)   │
│ createdAt      │ DATETIME   │ Criada em (automática)   │
│ updatedAt      │ DATETIME   │ Atualizada em (automát.) │
└────────────────┴────────────┴──────────────────────────┘
```

---

## 🔌 STACK TECNOLÓGICO

```
┌─────────────────────────────────────────────────┐
│ FRONTEND                                        │
├─────────────────────────────────────────────────┤
│ ✓ HTML5                                         │
│ ✓ CSS3 (Design responsivo com Grid/Flexbox)   │
│ ✓ JavaScript Vanilla (sem frameworks)          │
│ ✓ Fetch API (comunicação com backend)          │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ BACKEND                                         │
├─────────────────────────────────────────────────┤
│ ✓ Node.js (Runtime JavaScript)                 │
│ ✓ Express.js (Framework web)                   │
│ ✓ Sequelize (ORM para MySQL)                   │
│ ✓ CORS (Cross-Origin Resource Sharing)         │
│ ✓ mysql2 (Driver MySQL)                        │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ BANCO DE DADOS                                  │
├─────────────────────────────────────────────────┤
│ ✓ MySQL 5.7+                                   │
│ ✓ Índices para performance                     │
│ ✓ Timestamps automáticos                       │
└─────────────────────────────────────────────────┘
```

---

## ✨ FUNCIONALIDADES

✅ **Registrar Vendas**
   - Informar nome, cliente, quantidade e localização
   - Dados salvos automaticamente no banco

✅ **Ranking em Tempo Real**
   - Vendedores ordenados pelo total vendido
   - Atualiza conforme vendas são adicionadas

✅ **Histórico de Vendas**
   - Visualiza todas as vendas registradas
   - Ordenadas da mais recente para a mais antiga

✅ **Deletar Vendas**
   - Remove venda do banco de dados
   - Ranking atualiza automaticamente

✅ **API RESTful Completa**
   - POST (criar), GET (listar), PUT (atualizar), DELETE (deletar)
   - 6 endpoints diferentes

✅ **Design Responsivo**
   - Funciona em desktop, tablet e mobile
   - Interface moderna e intuitiva

✅ **Persistência de Dados**
   - MySQL armazena tudo permanentemente
   - Banco de dados em `ranking_vendas.vendas`

---

## 🚀 COMO COMEÇAR

### 1. Criar o Banco de Dados
```bash
# Opção A: Execute no MySQL
CREATE DATABASE ranking_vendas;

# Opção B: Se tiver MySQL Client instalado
mysql -u root -p < setup-database.sql
```

### 2. Verificar Credenciais
Abra: `backend/config/database.js`

Execute as credenciais de seu MySQL:
```javascript
const sequelize = new Sequelize('ranking_vendas', 'seu-usuario', 'sua-senha', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});
```

### 3. Instalar Dependências
```bash
npm install
```

### 4. Iniciar Servidor
```bash
npm start
```

Ou com auto-reload:
```bash
npm run dev
```

### 5. Abrir no Navegador
```
http://localhost:3001
```

---

## 📊 EXEMPLO DE USO

```
Passo 1: Preencher o formulário
   Nome: "José"
   Cliente: "João Silva" 
   Quantidade: "10"
   Localização: "São Paulo"

Passo 2: Clicar em "Adicionar Venda"

Passo 3: Dados vão para a API
   POST /api/vendas

Passo 4: Backend valida e salva no MySQL
   INSERT INTO vendas (...)

Passo 5: Frontend recarrega dados
   GET /api/vendas
   GET /api/ranking

Passo 6: Dashboard atualiza em tempo real
   ✓ Ranking mostra José em 1º lugar com 10 vendas
   ✓ Histórico mostra a venda registrada
```

---

## 🔐 CREDENCIAIS PADRÃO MySQL

```
Database: ranking_vendas
Username: root
Password: root
Host: localhost
Port: 3306
```

⚠️ Se suas credenciais forem diferentes, edite em:
`backend/config/database.js`

---

## 📞 DOCUMENTAÇÃO ADICIONAL

| Arquivo | Conteúdo |
|---------|----------|
| [README.md](README.md) | Visão geral do projeto |
| [QUICK_START.md](QUICK_START.md) | Iniciar em 5 passos |
| [DATABASE.md](DATABASE.md) | Tudo sobre o banco de dados |
| [ENDPOINTS.md](ENDPOINTS.md) | Documentação completa da API |
| [setup-database.sql](setup-database.sql) | Script SQL para criar o banco |

---

## ✅ CHECKLIST FINAL

- [ ] MySQL está instalado e rodando
- [ ] Banco `ranking_vendas` foi criado
- [ ] Node.js e npm estão instalados
- [ ] `npm install` foi executado
- [ ] Credenciais estão corretas em `backend/config/database.js`
- [ ] Backend inicia com sucesso: `npm start`
- [ ] Frontend abre em `http://localhost:3001`
- [ ] Consegue registrar uma venda
- [ ] Ranking atualiza em tempo real
- [ ] Histórico de vendas aparece

---

## 🎉 PRONTO!

Seu site de ranking de vendas está 100% funcional!

**Próximos passos:**
1. ✅ Configurar MySQL
2. ✅ Iniciar servidor
3. ✅ Abrir no navegador
4. ✅ Começar a registrar vendas
5. ✅ Monitorar seu ranking!

**Boa sorte! 🚀**
