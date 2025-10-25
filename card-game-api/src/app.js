const express = require('express');
const sequelize = require('./config/database');

require('./models/tipo');
require('./models/ciudad');
require('./models/carta');

// Rutas
const tipoRoutes = require('./routes/tipo.routes');
const ciudadRoutes = require('./routes/ciudad.routes');
const cartaRoutes = require('./routes/carta.routes');

const app = express();
app.use(express.json());

app.use('/api/tipos', tipoRoutes);
app.use('/api/ciudades', ciudadRoutes);
app.use('/api/cartas', cartaRoutes);
app.use('/api/cartas', require('./routes/carta.routes'));

sequelize.sync().then(() => {
    console.log('Base de datos sincronizada exitosamente ✅');
});

module.exports = app;
