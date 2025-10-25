const Tipo = require('../models/tipo');

exports.getTipos = async (req, res) => {
    try {
    const tipos = await Tipo.findAll();
    res.json(tipos);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener los tipos', error });
}
};

exports.getTipoById = async (req, res) => {
    try {
    const tipo = await Tipo.findByPk(req.params.id);
    if (!tipo) return res.status(404).json({ message: 'Tipo no encontrado' });
    res.json(tipo);
} catch (error) {
    res.status(500).json({ message: 'Error al obtener el tipo', error });
}
};

exports.createTipo = async (req, res) => {
    try {
    const { nombre } = req.body;
    const nuevoTipo = await Tipo.create({ nombre });
    res.status(201).json(nuevoTipo);
} catch (error) {
    res.status(500).json({ message: 'Error al crear el tipo', error });
}
};

exports.updateTipo = async (req, res) => {
    try {
    const { id } = req.params;
    const { nombre } = req.body;

    const tipo = await Tipo.findByPk(id);
    if (!tipo) return res.status(404).json({ message: 'Tipo no encontrado' });

    tipo.nombre = nombre;
    await tipo.save();

    res.json({ message: 'Tipo actualizado correctamente', tipo });
} catch (error) {
    res.status(500).json({ message: 'Error al actualizar el tipo', error });
}
};

exports.deleteTipo = async (req, res) => {
    try {
    const { id } = req.params;
    const tipo = await Tipo.findByPk(id);
    if (!tipo) return res.status(404).json({ message: 'Tipo no encontrado' });

    await tipo.destroy();
    res.json({ message: 'Tipo eliminado correctamente' });
} catch (error) {
    res.status(500).json({ message: 'Error al eliminar el tipo', error });
}
};
