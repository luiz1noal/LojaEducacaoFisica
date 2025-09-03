const express = require("express");
const cors = require("cors");

const livrosRoutes = require("./routes/livrosRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const carrinhoRoutes = require("./routes/carrinhoRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // para servir os arquivos

app.use("/livros", livrosRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/carrinho", carrinhoRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));


/*
const express = require("express");
const cors = require("cors");
const livrosRoutes = require("./routes/livrosRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/livros", livrosRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
*/