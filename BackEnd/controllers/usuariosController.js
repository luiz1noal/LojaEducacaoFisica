const { getUsuario } = require("../models/usuariosModel");

const login = async (req, res) => {
  const { nome, senha } = req.body;
  const usuario = await getUsuario(nome, senha);

  if (usuario) {
    res.json({ sucesso: true, usuarioId: usuario.id });
  } else {
    res.status(401).json({ sucesso: false, mensagem: "Usuário ou senha incorretos" });
  }
};

module.exports = { login };
