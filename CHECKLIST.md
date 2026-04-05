# ✅ CHECKLIST DE CONFIGURAÇÃO

## 🔧 ANTES DE COMEÇAR

### [ ] Verificar Pré-requisitos
- [ ] MySQL instalado e rodando
- [ ] Node.js instalado
- [ ] npm instalado
- [ ] Um editor de código ou terminal

### [ ] Verificar Arquivos Criados
- [ ] ✅ `backend/config/database.js`
- [ ] ✅ `backend/models/Venda.js`
- [ ] ✅ `backend/controllers/vendaController.js`
- [ ] ✅ `backend/routes/vendas.js`
- [ ] ✅ `backend/server.js`
- [ ] ✅ `frontend/index.html`
- [ ] ✅ `frontend/style.css`
- [ ] ✅ `frontend/script.js`
- [ ] ✅ Documentação (README.md, DATABASE.md, etc)

---

## 🗄️ CONFIGURAR BANCO DE DADOS

### [ ] Passo 1: Criar Banco MySQL

```sql
CREATE DATABASE ranking_vendas;
```

Status: _______________

### [ ] Passo 2: Executar Script SQL (Alternativo)

```bash
mysql -u root -p < setup-database.sql
```

Status: _______________

### [ ] Passo 3: Verificar Criação

```sql
SHOW DATABASES;
USE ranking_vendas;
SHOW TABLES;
```

Resultado: ✅ Database criado com sucesso!

---

## ⚙️ CONFIGURAR BACKEND

### [ ] Passo 1: Instalar Dependências

```bash
npm install
```

Esperado:
- ✓ express@5.2.1
- ✓ mysql2@3.20.0
- ✓ sequelize@6.37.8
- ✓ cors@2.8.6

Status: _______________

### [ ] Passo 2: Verificar Credenciais

Abra: `backend/config/database.js`

```javascript
// Verificar se está assim:
const sequelize = new Sequelize('ranking_vendas', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});
```

- [ ] Database: ranking_vendas ✓
- [ ] Username: root ✓
- [ ] Password: root ✓
- [ ] Host: localhost ✓
- [ ] Port: 3306 ✓

Se forem diferentes, **edite o arquivo!**

Status: _______________

### [ ] Passo 3: Iniciar Servidor

```bash
npm start
```

Esperado ver no terminal:

```
✓ Conectado ao banco de dados MySQL com sucesso!
✓ Banco de dados sincronizado!
🚀 Servidor rodando em http://localhost:3001
🌐 Acesse o Frontend em http://localhost:3001
📡 API disponível em http://localhost:3001/api
```

Status: _______________

---

## 🌐 TESTAR FRONTEND

### [ ] Passo 1: Abrir Navegador

Digite: `http://localhost:3001`

Esperado: Página de ranking de vendas aparece com:
- [ ] Título "📊 Ranking de Vendas"
- [ ] Formulário de cadastro de vendas
- [ ] Seção de ranking vazia
- [ ] Seção de histórico vazio

Status: _______________

### [ ] Passo 2: Testar Formulário

1. Preencha:
   - Seu Nome: **José**
   - Nome do Cliente: **João Silva**
   - Quantidade Vendida: **10**
   - Localização da Venda: **São Paulo**

2. Clique em "Adicionar Venda"

3. Esperado:
   - [ ] Mensagem de sucesso aparecer
   - [ ] Ranking mostra "1º - José - 10 vendas"
   - [ ] Histórico mostra a venda registrada
   - [ ] Formulário limpo

Status: _______________

### [ ] Passo 3: Adicionar Mais Vendas

Repita o passo 2 com:

**Venda 2:**
- Seu Nome: **José**
- Nome do Cliente: **Maria Santos**
- Quantidade Vendida: **5**
- Localização: **Rio de Janeiro**

**Venda 3:**
- Seu Nome: **Carlos**
- Nome do Cliente: **Pedro Costa**
- Quantidade Vendida: **8**
- Localização: **Belo Horizonte**

Esperado ranking:
```
1º - José - 15 vendas (10 + 5)
2º - Carlos - 8 vendas
```

Status: _______________

### [ ] Passo 4: Testar Deletar

1. Clique no botão "Deletar" de qualquer venda
2. Confirme a ação
3. Esperado:
   - [ ] Venda removida
   - [ ] Ranking atualiza
   - [ ] Mensagem de sucesso

Status: _______________

---

## 📡 TESTAR API

### [ ] Testar GET /api/ranking

Abra no navegador: `http://localhost:3001/api/ranking`

Esperado: JSON com ranking

```json
[
  {
    "posicao": 1,
    "nomeVendedor": "José",
    "totalVendido": 15,
    "quantidadeVendas": 2
  }
]
```

Status: _______________

### [ ] Testar GET /api/vendas

Abra no navegador: `http://localhost:3001/api/vendas`

Esperado: JSON com todas as vendas

Status: _______________

---

## 🎉 FINALIZAÇÃO

### [ ] Verificar Tudo

- [ ] Backend rodando sem erros
- [ ] Frontend carrega com sucesso
- [ ] Formulário funciona
- [ ] Ranking atualiza em tempo real
- [ ] Histórico mostra vendas
- [ ] Delete funciona
- [ ] API responde
- [ ] Banco de dados recebe dados

### [ ] Documentação Consultada

- [ ] README.md - Para overview
- [ ] QUICK_START.md - Para iniciar
- [ ] DATABASE.md - Para banco de dados
- [ ] ENDPOINTS.md - Para API
- [ ] DADOS_BANCO.md - Para entender dados

### [ ] Próximos Passos

- [ ] Adicionar mais vendas
- [ ] Monitorar ranking
- [ ] Fazer backup do banco
- [ ] Customizar conforme necessário

---

## 📊 RESULTADO FINAL

| Item | Status |
|------|--------|
| Backend | ✅ Funcionando |
| Frontend | ✅ Funcionando |
| Banco de Dados | ✅ Conectado |
| API | ✅ Respondendo |
| Validação | ✅ OK |
| Ranking | ✅ Atualizando |
| Histórico | ✅ Exibindo |
| Delete | ✅ Funcionando |

---

## 🚀 VOCÊ ESTÁ PRONTO!

Parabéns! Seu site de ranking de vendas está 100% funcional!

### Agora você pode:

✅ Registrar suas vendas  
✅ Ver o ranking em tempo real  
✅ Acompanhar histórico  
✅ Gerenciar dados  
✅ Usar a API  

### Dúvidas?

1. Consulte a documentação (README.md, DATABASE.md)
2. Verifique o console do navegador (F12)
3. Verifique logs do backend
4. Confirme se MySQL está rodando

---

**Data de Conclusão:** _______________  
**Data da Primeira Venda:** _______________  
**Total de Vendas Registradas:** _______________

---

*Desenvolvido com ❤️ para otimizar suas vendas*
