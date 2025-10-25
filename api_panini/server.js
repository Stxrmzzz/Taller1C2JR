const express = require("express");
const cors = require("cors");
const sequelize = require("./src/config/database");

const seleccionesRoutes = require("./src/routes/selecciones.routes");
const jugadoresRoutes = require("./src/routes/jugadores.routes");

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/selecciones", seleccionesRoutes);
app.use("/api/jugadores", jugadoresRoutes);

sequelize.sync().then(() => {
  console.log("Base de datos conectada ✅");
  app.listen(3001, () => {
    console.log("Servidor corriendo en http://localhost:3001");
  });
});
