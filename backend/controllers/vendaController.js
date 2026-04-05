const Venda = require('../models/Venda');

// Criar nova venda
exports.criarVenda = async (req, res) => {
  try {
    const { nomeVendedor, quantidade, localizacao, nomeCliente } = req.body;

    // Validar dados
    if (!nomeVendedor || !quantidade || !localizacao || !nomeCliente) {
      return res.status(400).json({
        erro: 'Todos os campos são obrigatórios'
      });
    }

    const venda = await Venda.create({
      nomeVendedor,
      quantidade: parseInt(quantidade),
      localizacao,
      nomeCliente
    });

    res.status(201).json({
      mensagem: 'Venda registrada com sucesso!',
      venda
    });
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao criar venda',
      detalhes: error.message
    });
  }
};

// Listar todas as vendas com ranking
exports.listarVendas = async (req, res) => {
  try {
    const vendas = await Venda.findAll({
      order: [['quantidade', 'DESC']],
      raw: true
    });

    // Calcular ranking e total vendido por vendedor
    const ranking = {};
    vendas.forEach((venda, index) => {
      if (!ranking[venda.nomeVendedor]) {
        ranking[venda.nomeVendedor] = {
          nomeVendedor: venda.nomeVendedor,
          totalVendido: 0,
          vendas: []
        };
      }
      ranking[venda.nomeVendedor].totalVendido += venda.quantidade;
      ranking[venda.nomeVendedor].vendas.push(venda);
    });

    // Converter para array e ordenar
    const rankingArray = Object.values(ranking).sort((a, b) => b.totalVendido - a.totalVendido);

    res.json({
      vendas,
      ranking: rankingArray
    });
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao listar vendas',
      detalhes: error.message
    });
  }
};

// Obter venda por ID
exports.obterVenda = async (req, res) => {
  try {
    const { id } = req.params;
    const venda = await Venda.findByPk(id);

    if (!venda) {
      return res.status(404).json({
        erro: 'Venda não encontrada'
      });
    }

    res.json(venda);
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao obter venda',
      detalhes: error.message
    });
  }
};

// Atualizar venda
exports.atualizarVenda = async (req, res) => {
  try {
    const { id } = req.params;
    const { nomeVendedor, quantidade, localizacao, nomeCliente } = req.body;

    const venda = await Venda.findByPk(id);

    if (!venda) {
      return res.status(404).json({
        erro: 'Venda não encontrada'
      });
    }

    await venda.update({
      nomeVendedor: nomeVendedor || venda.nomeVendedor,
      quantidade: quantidade || venda.quantidade,
      localizacao: localizacao || venda.localizacao,
      nomeCliente: nomeCliente || venda.nomeCliente
    });

    res.json({
      mensagem: 'Venda atualizada com sucesso!',
      venda
    });
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao atualizar venda',
      detalhes: error.message
    });
  }
};

// Deletar venda
exports.deletarVenda = async (req, res) => {
  try {
    const { id } = req.params;
    const venda = await Venda.findByPk(id);

    if (!venda) {
      return res.status(404).json({
        erro: 'Venda não encontrada'
      });
    }

    await venda.destroy();

    res.json({
      mensagem: 'Venda deletada com sucesso!'
    });
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao deletar venda',
      detalhes: error.message
    });
  }
};

// Obter ranking de vendedores
exports.obterRanking = async (req, res) => {
  try {
    const vendas = await Venda.findAll({
      raw: true
    });

    const ranking = {};
    vendas.forEach((venda) => {
      if (!ranking[venda.nomeVendedor]) {
        ranking[venda.nomeVendedor] = {
          nomeVendedor: venda.nomeVendedor,
          totalVendido: 0,
          quantidadeVendas: 0
        };
      }
      ranking[venda.nomeVendedor].totalVendido += venda.quantidade;
      ranking[venda.nomeVendedor].quantidadeVendas += 1;
    });

    const rankingArray = Object.values(ranking)
      .sort((a, b) => b.totalVendido - a.totalVendido)
      .map((item, index) => ({
        ...item,
        posicao: index + 1
      }));

    res.json(rankingArray);
  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao obter ranking',
      detalhes: error.message
    });
  }
};
