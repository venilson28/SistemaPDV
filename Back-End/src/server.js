const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const produtoRoutes = require('./routes/produtoRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// 1. Libera o acesso do React (evita bloqueio de CORS no navegador)
app.use(cors());

// 2. Permite que o servidor entenda dados enviados em JSON (como no POST de produto)
app.use(express.json());

// 3. Rota simples para testar se servidor e banco estão funcionando
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    return res.status(200).json({ servidor: 'ok', banco: 'conectado' });
  } catch (error) {
    console.error('Erro na conexão com o banco:', error);
    return res.status(500).json({ servidor: 'ok', banco: 'erro' });
  }
});

// 4. Liga todas as rotas de produtos em /api/produtos
app.use('/api/produtos', produtoRoutes);

// 5. Inicia o servidor na porta escolhida
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});