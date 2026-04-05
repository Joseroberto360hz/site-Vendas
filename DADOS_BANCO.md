# 💾 O QUE COLOCAR NO BANCO DE DADOS MYSQL

## 📋 Informações Necessárias Para Cada Venda

Quando você registra uma venda, o banco precisa dos seguintes dados:

| Campo | Tipo | Exemplo | Obrigatório |
|-------|------|---------|-------------|
| **nomevendedor** | Texto | "José" | ✅ Sim |
| **nomecliente** | Texto | "João Silva" | ✅ Sim |
| **quantidade** | Número | 10 | ✅ Sim |
| **localizacao** | Texto | "São Paulo" | ✅ Sim |

## 🗂️ Estrutura da Tabela

```sql
CREATE TABLE vendas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomevendedor VARCHAR(255) NOT NULL,
    nomecliente VARCHAR(255) NOT NULL,
    quantidade INT NOT NULL,
    localizacao VARCHAR(255) NOT NULL,
    datavenda DATETIME DEFAULT CURRENT_TIMESTAMP,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 📝 Exemplos de Dados Para Inserir

### Exemplo 1: Uma venda de José
```sql
INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao)
VALUES ('José', 'João Silva', 10, 'São Paulo');
```

### Exemplo 2: Múltiplas vendas do mesmo vendedor
```sql
INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao) VALUES
('José', 'João Silva', 10, 'São Paulo'),
('José', 'Maria Santos', 5, 'Rio de Janeiro'),
('José', 'Pedro Costa', 8, 'Campinas');
```

### Exemplo 3: Vendas de múltiplos vendedores
```sql
INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao) VALUES
('José', 'João Silva', 10, 'São Paulo'),
('José', 'Maria Santos', 5, 'Rio de Janeiro'),
('Carlos', 'Pedro Costa', 8, 'Belo Horizonte'),
('Carlos', 'Ana Oliveira', 12, 'Brasília'),
('Maria', 'Lucas Ferreira', 6, 'Salvador');
```

## 🔍 Verificar Dados Inseridos

```sql
-- Ver todas as vendas
SELECT * FROM vendas;

-- Ver quantas vendas existem
SELECT COUNT(*) AS total_vendas FROM vendas;

-- Ver vendas do José
SELECT * FROM vendas WHERE nomevendedor = 'José';

-- Ver ranking (total vendido por vendedor)
SELECT nomevendedor, SUM(quantidade) AS total_vendido, COUNT(*) AS num_vendas
FROM vendas
GROUP BY nomevendedor
ORDER BY total_vendido DESC;
```

## 📊 Resultado do Ranking (Após inserir os exemplos)

Com os exemplos acima, o ranking ficaria assim:

```
Posição | Nome    | Total Vendido | Número de Vendas
--------|---------|---------------|-----------------
   1    | José    | 23            | 3
   2    | Carlos  | 20            | 2
   3    | Maria   | 6             | 1
```

## 🎯 O Que Significa Cada Campo

### **nomevendedor** - Seu Nome
O nome de quem está vendendo. Exemplo:
- "José"
- "Carlos Silva"
- "Ana Costa"

### **nomecliente** - Nome de Quem Comprou
O nome da pessoa que você vendeu para. Exemplo:
- "João Silva"
- "Maria Santos"
- "Pedro Costa"

### **quantidade** - Quantos Itens Vendeu
O número de unidades vendidas. Exemplo:
- 10 (se vendeu 10 itens)
- 5 (se vendeu 5 itens)
- 100 (se vendeu 100 itens)

### **localizacao** - Para Onde Vendeu
A cidade/região para onde você vendeu. Exemplo:
- "São Paulo"
- "Rio de Janeiro"
- "Belo Horizonte"
- "Região C"

## 🚀 Inserir Via Interface Web

**Opção 1: Interface Gráfica (Recomendado)**
1. Abra http://localhost:3001
2. Preencha o formulário:
   - Seu Nome: **José**
   - Nome do Cliente: **João Silva**
   - Quantidade Vendida: **10**
   - Localização da Venda: **São Paulo**
3. Clique em "Adicionar Venda"
4. ✅ Feito! Dados salvos no MySQL

**Opção 2: API via cURL**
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

**Opção 3: MySQL Direto**
```bash
mysql -u root -p ranking_vendas
```
Depois execute:
```sql
INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao)
VALUES ('José', 'João Silva', 10, 'São Paulo');
```

## ⚠️ Validações

O sistema valida:
- ❌ Campo vazio → Erro
- ❌ Quantidade não numérica → Erro
- ❌ Quantidade menor que 1 → Erro
- ✅ Todos campos preenchidos → OK

## 🔄 Update/Atualizar Dados

Se precisar atualizar uma venda:

```sql
UPDATE vendas 
SET quantidade = 15, nomecliente = 'João Silva Atualizado'
WHERE id = 1;
```

## 🗑️ Delete/Deletar Dados

Se precisar deletar uma venda:

```sql
DELETE FROM vendas WHERE id = 1;
```

## 📈 Analytics Úteis

### Total vendido por vendedor:
```sql
SELECT nomevendedor, SUM(quantidade) AS total
FROM vendas
GROUP BY nomevendedor
ORDER BY total DESC;
```

### Vendas por localização:
```sql
SELECT localizacao, COUNT(*) AS num_vendas, SUM(quantidade) AS total
FROM vendas
GROUP BY localizacao
ORDER BY total DESC;
```

### Vendedor com mais clientes:
```sql
SELECT nomevendedor, COUNT(DISTINCT nomecliente) AS num_clientes
FROM vendas
GROUP BY nomevendedor
ORDER BY num_clientes DESC;
```

### Média de itens por venda:
```sql
SELECT nomevendedor, AVG(quantidade) AS media
FROM vendas
GROUP BY nomevendedor
ORDER BY media DESC;
```

## ✅ Resumo

1. **Criar banco:** `CREATE DATABASE ranking_vendas;`
2. **Criar tabela:** Execute `setup-database.sql`
3. **Inserir dados:** Use a interface web ou SQL
4. **Visualizar:** Acesse http://localhost:3001
5. **Analytics:** Use queries SQL conforme necessário

**Tudo pronto para começar! 🎉**
