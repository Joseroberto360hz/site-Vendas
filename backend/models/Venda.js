const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modelo de Venda
const Venda = sequelize.define('Venda', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nomeVendedor: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Nome do vendedor é obrigatório' }
    }
  },
  quantidade: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: { msg: 'Quantidade deve ser um número' },
      min: { args: [1], msg: 'Quantidade deve ser maior que 0' }
    }
  },
  localizacao: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Localização é obrigatória' }
    }
  },
  nomeCliente: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'Nome do cliente é obrigatório' }
    }
  },
  dataVenda: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'vendas',
  timestamps: true,
  underscored: true
});

module.exports = Venda;
