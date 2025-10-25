const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Seleccion = sequelize.define('Seleccion', {
  pais: {
    type: DataTypes.STRING,
    allowNull: false
  },
  confederacion: {
    type: DataTypes.STRING,
    allowNull: false
  },
  campeonatos: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  escudo_url: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Seleccion;
