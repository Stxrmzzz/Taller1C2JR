const { DataTypes } = require('sequelize');
const sequelize = require('../database/db');

const Ciudad = sequelize.define('Ciudad', {
nombre: {
    type: DataTypes.STRING,
    allowNull: false
}
});

module.exports = Ciudad;
