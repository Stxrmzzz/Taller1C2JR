const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
  storage: path.join(__dirname, '../../cardgame.sqlite') // archivo .sqlite en la raíz del proyecto
});

module.exports = sequelize;
