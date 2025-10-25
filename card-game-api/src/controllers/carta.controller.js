const Carta = require('../models/carta');
const Tipo = require('../models/tipo');
const Ciudad = require('../models/ciudad');

// Obtener todas las cartas
exports.getCartas = async (req, res) => {
    try {
    const cartas = await Carta.findAll({
        include: [
        { model: Tipo, attributes: ['id', 'nombre'] },
        { model: Ciudad, attributes: ['id', 'nombre'] }
    ]
    });
    res.json(cartas);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener las cartas', error });
}
};

// Obtener carta por ID
exports.getCartaById = async (req, res) => {
    try {
    const carta = await Carta.findByPk(req.params.id, {
        include: [
        { model: Tipo, attributes: ['id', 'nombre'] },
        { model: Ciudad, attributes: ['id', 'nombre'] }
    ]
    });
    if (!carta) return res.status(404).json({ message: 'Carta no encontrada' });
    res.json(carta);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener la carta', error });
}
};

// Crear carta
exports.createCarta = async (req, res) => {
    try {
    const { nombre, nivel_poder, imagen, tipo_id, ciudad_id } = req.body;

    if (!nombre || !nivel_poder || !imagen || !tipo_id || !ciudad_id)
        return res.status(400).json({ message: 'Faltan datos obligatorios' });

    const tipo = await Tipo.findByPk(tipo_id);
    if (!tipo) return res.status(400).json({ message: 'Tipo no existe' });

    const ciudad = await Ciudad.findByPk(ciudad_id);
    if (!ciudad) return res.status(400).json({ message: 'Ciudad no existe' });

    const carta = await Carta.create({ nombre, nivel_poder, imagen, tipo_id, ciudad_id });
    res.status(201).json(carta);
} catch (error) {
    res.status(500).json({ message: 'Error al crear la carta', error });
}
};

// Actualizar carta
exports.updateCarta = async (req, res) => {
    try {
    const carta = await Carta.findByPk(req.params.id);
    if (!carta) return res.status(404).json({ message: 'Carta no encontrada' });

    const { nombre, nivel_poder, imagen, tipo_id, ciudad_id } = req.body;

    if (tipo_id) {
        const tipo = await Tipo.findByPk(tipo_id);
        if (!tipo) return res.status(400).json({ message: 'Tipo no existe' });
    }

    if (ciudad_id) {
        const ciudad = await Ciudad.findByPk(ciudad_id);
        if (!ciudad) return res.status(400).json({ message: 'Ciudad no existe' });
    }

    await carta.update({ nombre, nivel_poder, imagen, tipo_id, ciudad_id });
    res.json({ message: 'Carta actualizada', carta });
} catch (error) {
    res.status(500).json({ message: 'Error al actualizar la carta', error });
}
};

// Eliminar carta
exports.deleteCarta = async (req, res) => {
    try {
    const carta = await Carta.findByPk(req.params.id);
    if (!carta) return res.status(404).json({ message: 'Carta no encontrada' });
    await carta.destroy();
    res.json({ message: 'Carta eliminada' });
} catch (error) {
    res.status(500).json({ message: 'Error al eliminar la carta', error });
}
};
