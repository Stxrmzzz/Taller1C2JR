const Ciudad = require('../models/ciudad');

// Listar todas las ciudades
exports.getCiudades = async (req, res) => {
    try {
    const ciudades = await Ciudad.findAll();
    res.json(ciudades);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener las ciudades', error });
}
};

// Obtener ciudad por ID
exports.getCiudadById = async (req, res) => {
    try {
    const ciudad = await Ciudad.findByPk(req.params.id);
    if (!ciudad) return res.status(404).json({ message: 'Ciudad no encontrada' });
    res.json(ciudad);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener la ciudad', error });
}
};

// Crear ciudad
exports.createCiudad = async (req, res) => {
    try {
    const { nombre } = req.body;
    const nuevaCiudad = await Ciudad.create({ nombre });
{}    res.status(201).json(nuevaCiudad);
} catch (error) {
    res.status(500).json({ message: 'Error al crear la ciudad', error });
}
};

// Actualizar ciudad
exports.updateCiudad = async (req, res) => {
    try {
    const ciudad = await Ciudad.findByPk(req.params.id);
    if (!ciudad) return res.status(404).json({ message: 'Ciudad no encontrada' });
    ciudad.nombre = req.body.nombre ?? ciudad.nombre;
    await ciudad.save();
    res.json({ message: 'Ciudad actualizada', ciudad });
} catch (error) {
    res.status(500).json({ message: 'Error al actualizar la ciudad', error });
}
};

// Eliminar ciudad
exports.deleteCiudad = async (req, res) => {
    try {
    const ciudad = await Ciudad.findByPk(req.params.id);
    if (!ciudad) return res.status(404).json({ message: 'Ciudad no encontrada' });
    await ciudad.destroy();
    res.json({ message: 'Ciudad eliminada' });
} catch (error) {
    res.status(500).json({ message: 'Error al eliminar la ciudad', error });
}
};
