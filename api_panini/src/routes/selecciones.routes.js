const express = require("express");
const router = express.Router();
const { listarSelecciones, obtenerSeleccion, jugadoresDeSeleccion } = require("../controllers/seleccion.controller");

router.get("/", listarSelecciones);
router.get("/:id", obtenerSeleccion);
router.get("/:id/jugadores", jugadoresDeSeleccion);

module.exports = router;

router.put("/:id", async (req, res) => {
  try {
    const Seleccion = require("../models/seleccion");
    const seleccion = await Seleccion.findByPk(req.params.id);
    if (!seleccion) {
      return res.status(404).json({ mensaje: "Selección no encontrada" });
    }

    await seleccion.update(req.body);
    res.json({ mensaje: "Selección actualizada con éxito ✅", seleccion });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
