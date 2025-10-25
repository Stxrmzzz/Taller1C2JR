const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Tipo = sequelize.define('Tipo', {
    nombre: {
    type: DataTypes.STRING,
    allowNull: false
}
});

module.exports = Tipo;

