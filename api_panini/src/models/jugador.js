const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Seleccion = require('./seleccion');

const Jugador = sequelize.define('Jugador', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  edad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  club: {
    type: DataTypes.STRING,
    allowNull: false
  },
  url_imagen: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dribling: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
  velocidad: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
  regate: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
  tiro: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
  pase: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
  fisico: { 
    type: DataTypes.INTEGER, 
    defaultValue: 0 
  },
});

Jugador.belongsTo(Seleccion, { foreignKey: 'seleccion_id' });
Seleccion.hasMany(Jugador, { foreignKey: 'seleccion_id' });

module.exports = Jugador;
