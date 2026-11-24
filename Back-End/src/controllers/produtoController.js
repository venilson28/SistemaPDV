const db = require('../config/db');

const CATEGORIAS_VALIDAS = ['porcoes', 'lanches', 'bebidas', 'sobremesas'];

// 1. Listar produtos (todos ou filtrados por ?categoria=...)
async function listarProdutos(req, res) {
  const { categoria } = req.query;

  try {
    if (categoria) {
      const catNormalizada = categoria.toLowerCase().trim();

      if (!CATEGORIAS_VALIDAS.includes(catNormalizada)) {
        return res.status(400).json({ erro: 'Categoria inválida.' });
      }

      const [rows] = await db.query(
        'SELECT * FROM produtos WHERE categoria = ? ORDER BY nome ASC',
        [catNormalizada]
      );
      return res.status(200).json(rows);
    }

    const [rows] = await db.query('SELECT * FROM produtos ORDER BY id DESC');
    return res.status(200).json(rows);
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    return res.status(500).json({ erro: 'Erro interno ao buscar produtos.' });
  }
}

// 2. Adicionar novo produto no estoque
async function criarProduto(req, res) {
  const { nome, descricao, categoria, preco, quantidade, unidade } = req.body;

  if (!nome || !categoria || preco === undefined) {
    return res.status(400).json({
      erro: 'Nome, categoria e preço são obrigatórios.',
    });
  }

  const catNormalizada = categoria.toLowerCase().trim();
  if (!CATEGORIAS_VALIDAS.includes(catNormalizada)) {
    return res.status(400).json({
      erro: 'Categoria inválida. Use: porcoes, lanches, bebidas ou sobremesas.',
    });
  }

  try {
    const sql = `
      INSERT INTO produtos (nome, descricao, categoria, preco, quantidade, unidade)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const valores = [
      nome.trim(),
      descricao ? descricao.trim() : null,
      catNormalizada,
      Number(preco),
      Number(quantidade) || 0,
      unidade ? unidade.trim() : 'un',
    ];

    const [result] = await db.query(sql, valores);

    return res.status(201).json({
      id: result.insertId,
      nome: valores[0],
      descricao: valores[1],
      categoria: valores[2],
      preco: valores[3],
      quantidade: valores[4],
      unidade: valores[5],
    });
  } catch (error) {
    console.error('Erro ao cadastrar produto:', error);
    return res.status(500).json({ erro: 'Erro interno ao cadastrar produto.' });
  }
}

module.exports = {
  listarProdutos,
  criarProduto,
};