const express = require("express");
const router = express.Router();
const jugadorController = require("../controllers/jugador.controller");

router.get("/", jugadorController.listarJugadores); 
router.get("/:id", jugadorController.obtenerJugadorPorId);

module.exports = router;
