const { Sequelize } = require('sequelize');

const {
  DB_NAME = 'ranking_vendas',
  DB_USER = 'root',
  DB_PASSWORD = 'ranking',
  DB_HOST = 'localhost',
  DB_PORT = 3306,
} = process.env;

// Configuração do banco de dados MySQL
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: 'mysql',
  port: DB_PORT,
  logging: false // Mude para true se quiser ver as queries
});

// Testar conexão
sequelize.authenticate()
  .then(() => {
    console.log('✓ Conectado ao banco de dados MySQL com sucesso!');
  })
  .catch((err) => {
    console.error('✗ Erro ao conectar ao banco de dados:', err.message);
  });

module.exports = sequelize;
