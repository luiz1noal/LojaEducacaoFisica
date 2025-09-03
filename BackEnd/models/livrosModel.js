let livros = [];

const getLivros = async () => livros;

const addLivro = async (titulo, autor, preco, estoque, arquivo) => {
  const novoLivro = {
    id: livros.length + 1,
    titulo,
    autor,
    preco,
    estoque,
    arquivo
  };
  livros.push(novoLivro);
  return novoLivro;
};

module.exports = { getLivros, addLivro };

/*
// Dados em memória
let livros = [
  { id: 1, titulo: "Educação Física Básica", autor: "João Silva", preco: 50.0, estoque: 10 },
  { id: 2, titulo: "Atividade Física para Crianças", autor: "Maria Souza", preco: 70.0, estoque: 5 }
];

// Listar livros
const getLivros = async () => {
  return livros;
};

// Adicionar livro
const addLivro = async (titulo, autor, preco, estoque) => {
  if (!titulo || !autor || !preco || !estoque) {
    throw new Error("Dados inválidos");
  }

  const novoLivro = {
    id: livros.length + 1,
    titulo,
    autor,
    preco,
    estoque
  };

  livros.push(novoLivro);
  return novoLivro;
};

module.exports = { getLivros, addLivro };
*/