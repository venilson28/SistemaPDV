const express = require('express');
const router = express.Router();
const { listarProdutos, criarProduto } = require('../controllers/produtoController');

// Quando alguém fizer GET na rota de produtos -> chama listarProdutos
router.get('/', listarProdutos);

// Quando alguém fizer POST na rota de produtos -> chama criarProduto
router.post('/', criarProduto);

module.exports = router;