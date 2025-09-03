const { getLivros, addLivro } = require("../models/livrosModel");

const listarLivros = async (req, res) => {
  const livros = await getLivros();
  res.json(livros);
};

const criarLivro = async (req, res) => {
  try {
    const { titulo, autor, preco, estoque } = req.body;
    const arquivo = req.file ? req.file.filename : null;

    if (!titulo || !autor || !preco || !estoque) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const novoLivro = await addLivro(titulo, autor, preco, estoque, arquivo);
    res.status(201).json(novoLivro);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar livro", detalhe: error.message });
  }
};

module.exports = { listarLivros, criarLivro };

/*
const { getLivros, addLivro } = require("../models/livrosModel");

const listarLivros = async (req, res) => {
  try {
    const livros = await getLivros();
    res.json(livros);
  } catch (error) {
    res.status(500).json({ error: "Erro ao listar livros" });
  }
};

const criarLivro = async (req, res) => {
  try {
    const { titulo, autor, preco, estoque } = req.body;
    const novoLivro = await addLivro(titulo, autor, preco, estoque);
    res.status(201).json(novoLivro);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar livro", detalhe: error.message });
  }
};

module.exports = { listarLivros, criarLivro };
*/