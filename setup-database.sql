-- ========================================
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS
-- RANKING DE VENDAS
-- ========================================

-- 1. Criar o banco de dados
CREATE DATABASE IF NOT EXISTS ranking_vendas;

-- 2. Usar o banco de dados
USE ranking_vendas;

-- 3. Criar a tabela de vendas
CREATE TABLE IF NOT EXISTS vendas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomevendedor VARCHAR(255) NOT NULL,
    nomecliente VARCHAR(255) NOT NULL,
    quantidade INT NOT NULL,
    localizacao VARCHAR(255) NOT NULL,
    datavenda DATETIME DEFAULT CURRENT_TIMESTAMP,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nomevendedor (nomevendedor),
    INDEX idx_datavenda (datavenda)
);

-- 4. Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_quantidade ON vendas(quantidade);
CREATE INDEX IF NOT EXISTS idx_localizacao ON vendas(localizacao);

-- 5. Adicionar dados de exemplo (comentado)
-- INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao) 
-- VALUES ('José', 'João Silva', 10, 'São Paulo');
-- INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao) 
-- VALUES ('José', 'Maria Santos', 5, 'Rio de Janeiro');
-- INSERT INTO vendas (nomevendedor, nomecliente, quantidade, localizacao) 
-- VALUES ('Carlos', 'Pedro Costa', 8, 'Belo Horizonte');

-- 6. Verificar criação
SELECT 'Banco criado com sucesso!' AS status;
SHOW TABLES;
DESCRIBE vendas;
