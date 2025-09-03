const express = require("express");
const multer = require("multer");
const { listarLivros, criarLivro } = require("../controllers/livrosController");
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.get("/", listarLivros);
router.post("/", upload.single("arquivo"), criarLivro);

module.exports = router;


/*
const express = require("express");
const { listarLivros, criarLivro } = require("../controllers/livrosController");
const router = express.Router();

router.get("/", listarLivros);
router.post("/", criarLivro);

module.exports = router;
*/
