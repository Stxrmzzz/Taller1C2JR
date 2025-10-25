const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');
const Tipo = require('./tipo');
const Ciudad = require('./ciudad');

const Carta = sequelize.define('Carta', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nivel_poder: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    imagen: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

Carta.belongsTo(Tipo, { foreignKey: 'tipo_id' });
Carta.belongsTo(Ciudad, { foreignKey: 'ciudad_id' });

module.exports = Carta;
