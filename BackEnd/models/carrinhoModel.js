let carrinho = []; // { usuarioId, livroId, quantidade }

const addAoCarrinho = async (usuarioId, livroId, quantidade) => {
  carrinho.push({ usuarioId, livroId, quantidade });
  return { usuarioId, livroId, quantidade };
};

const getCarrinho = async (usuarioId) => {
  return carrinho.filter(item => item.usuarioId === usuarioId);
};

module.exports = { addAoCarrinho, getCarrinho };
