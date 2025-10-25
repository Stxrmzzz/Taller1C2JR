const Jugador = require("../models/jugador");
const Seleccion = require("../models/seleccion");

exports.listarJugadores = async (req, res) => {
  try {
    const jugadores = await Jugador.findAll({
      include: {
        model: Seleccion,
        attributes: ["pais", "confederacion"],
      },
    });
    res.json(jugadores);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los jugadores" });
  }
};

exports.obtenerJugadorPorId = async (req, res) => {
  try {
    const jugador = await Jugador.findByPk(req.params.id, {
      include: {
        model: Seleccion,
        attributes: ["pais", "confederacion"],
      },
    });
    if (!jugador) {
      return res.status(404).json({ error: "Jugador no encontrado" });
    }
    res.json(jugador);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el jugador" });
  }
};
