const Seleccion = require("../models/seleccion");
const Jugador = require("../models/jugador");

exports.listarSelecciones = async (req, res) => {
    const selecciones = await Seleccion.findAll();
    res.json(selecciones);
};

exports.obtenerSeleccion = async (req, res) => {
    const seleccion = await Seleccion.findByPk(req.params.id);
    if (!seleccion) return res.status(404).json({ error: "Selección no encontrada" });
    res.json(seleccion);
};

exports.jugadoresDeSeleccion = async (req, res) => {
    const jugadores = await Jugador.findAll({
        where: { seleccion_id: req.params.id }
    });
    res.json(jugadores);
};
