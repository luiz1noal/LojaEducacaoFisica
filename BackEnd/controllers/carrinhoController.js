const { addAoCarrinho, getCarrinho } = require("../models/carrinhoModel");

const adicionarCarrinho = async (req, res) => {
  const { usuarioId, livroId, quantidade } = req.body;
  if (!usuarioId || !livroId || !quantidade) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios" });
  }
  const item = await addAoCarrinho(usuarioId, livroId, quantidade);
  res.status(201).json(item);
};

const listarCarrinho = async (req, res) => {
  const { usuarioId } = req.params;
  const itens = await getCarrinho(Number(usuarioId));
  res.json(itens);
};

module.exports = { adicionarCarrinho, listarCarrinho };
