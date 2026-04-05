const express = require('express');
const router = express.Router();
const vendaController = require('../controllers/vendaController');

// Rotas da API
router.post('/vendas', vendaController.criarVenda);           // Criar venda
router.get('/vendas', vendaController.listarVendas);          // Listar todas as vendas
router.get('/vendas/:id', vendaController.obterVenda);        // Obter venda específica
router.put('/vendas/:id', vendaController.atualizarVenda);    // Atualizar venda
router.delete('/vendas/:id', vendaController.deletarVenda);   // Deletar venda
router.get('/ranking', vendaController.obterRanking);         // Obter ranking de vendedores

module.exports = router;
