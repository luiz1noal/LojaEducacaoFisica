const express = require("express");
const { adicionarCarrinho, listarCarrinho } = require("../controllers/carrinhoController");
const router = express.Router();

router.post("/", adicionarCarrinho);
router.get("/:usuarioId", listarCarrinho);

module.exports = router;
