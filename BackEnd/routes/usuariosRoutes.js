const express = require("express");
const { login } = require("../controllers/usuariosController");
const router = express.Router();

router.post("/login", login);

module.exports = router;
