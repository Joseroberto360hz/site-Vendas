const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const sequelize = require('./config/database');
const Venda = require('./models/Venda');
const vendaRoutes = require('./routes/vendas');

const app = express();
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

console.log('PORT:', PORT);
console.log('HOST:', HOST);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Rotas
app.use('/api', vendaRoutes);

// Rota raiz - Servir index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Redirecionar todas as outras rotas para index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Sincronizar banco de dados e iniciar servidor
sequelize.sync({ alter: true }).then(() => {
  console.log('✓ Banco de dados sincronizado!');
  
  app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Servidor rodando em http://${HOST}:${PORT}`);
    console.log(`🌐 Acesse o Frontend em http://${HOST}:${PORT}`);
    console.log(`📡 API disponível em http://${HOST}:${PORT}/api\n`);
  });
}).catch((err) => {
  console.error('Erro ao sincronizar banco de dados:', err);
});
