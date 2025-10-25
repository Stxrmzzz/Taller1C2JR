const { Sequelize } = require('sequelize');

// Crea una conexión a SQLite (archivo local)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './cardgame.sqlite', 
    logging: false
}); 

module.exports = sequelize;