# 🚀 GUIA DE INÍCIO RÁPIDO

## Passo 1: Criar Banco de Dados

**Opção A - MySQL Workbench ou terminal:**
```sql
CREATE DATABASE ranking_vendas;
```

**Opção B - Executar arquivo SQL:**
```bash
mysql -u root -p < setup-database.sql
```

## Passo 2: Verificar Credenciais

Abra: `backend/config/database.js`

Confirme se as credenciais de acesso MySQL estão corretas:
- Username: **root**
- Password: **root**
- Host: **localhost**
- Port: **3306**

Se forem diferentes, atualize no arquivo!

## Passo 3: Instalar Dependências

```bash
npm install
```

## Passo 4: Iniciar Servidor

```bash
npm start
```

## Passo 5: Abrir no Navegador

```
http://localhost:3001
```

## ✅ Pronto!

Agora você pode:
- ✏️ Registrar suas vendas
- 📊 Ver o ranking em tempo real
- 📋 Histórico de vendas
- 🗑️ Deletar vendas

---

## 📲 Estrutura de Dados

Quando você adiciona uma venda, o banco recebe:

```
nomevendedor: Seu nome (ex: "José")
nomecliente: Nome do cliente (ex: "João Silva")
quantidade: Quantos itens (ex: 10)
localizacao: Para onde vendeu (ex: "São Paulo")
datavenda: Data/hora (automática)
```

Tudo fica armazenado em: `ranking_vendas.vendas`

---

## 🔧 Necessário ter instalado:

- ✅ Node.js (já tem)
- ✅ NPM (já tem)
- ✅ MySQL (precisa estar rodando)

---

## ❓ Dúvidas?

1. Verifique o **README.md** para mais detalhes
2. Consulte **DATABASE.md** para detalhar o banco
3. Veja **ENDPOINT.md** para testar a API

Qualquer erro? Verifique:
- MySQL está rodando?
- Banco `ranking_vendas` foi criado?
- Credenciais estão certas?
- Terminal mostra "Servidor rodando"?
