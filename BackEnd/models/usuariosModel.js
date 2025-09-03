let usuarios = [
    { id: 1, nome: "professor1", senha: "123" } // senha em texto apenas para simulação
  ];
  
  const getUsuario = async (nome, senha) => {
    return usuarios.find(u => u.nome === nome && u.senha === senha);
  };
  
  module.exports = { usuarios, getUsuario };
  