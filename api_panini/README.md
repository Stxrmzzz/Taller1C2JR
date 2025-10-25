# API Álbum Panini Digital – Mundial 2026

API REST desarrollada para gestionar las selecciones de fútbol y los jugadores del Mundial 2026, como parte del álbum Panini digital. Permite consultar equipos, ver detalles de una selección específica, y obtener la lista de jugadores asociados a cada una.

# Características de la API:

✔ Listar todas las selecciones
✔ Ver detalle de una selección
✔ Listar jugadores pertenecientes a una selección
✔ Consultar un jugador por ID
✔ Base de datos relacional con Sequelize
✔ Seed inicial para poblar la BD automáticamente

# Modelo de datos:

Selecciones

País

Confederación (CONMEBOL, UEFA, etc.)

Veces campeón del mundo

URL del escudo

Jugadores

Nombre

Edad

Club al que pertenece

Imagen del jugador (URL)

Dribling

Velocidad

Regate

# Estructura del Proyecto
src/
│── config/
│   └── database.js
│── controllers/
│   ├── seleccion.controller.js
│   └── jugador.controller.js
│── models/
│   ├── seleccion.js
│   └── jugador.js
│── routes/
│   ├── seleccion.routes.js
│   └── jugador.routes.js
│── seed/
│   └── seed.js
│── app.js
└── server.js

# Tecnologías utilizadas:
Tecnología	Uso
Node.js	Backend
Express	Framework para API
Sequelize ORM	Manejo de BD
SQLite/MySQL (se puede cambiar)	Base de datos

▶ Instalación y ejecución
# Instalar dependencias
npm install

# Ejecutar seed (crea y llena la BD)
node src/seed/seed.js

# Iniciar servidor
npm start

# Endpoints Principales
Método	Ruta	Descripción
GET	/selecciones	Listar todas las selecciones
GET	/selecciones/:id	Ver una selección con sus jugadores
GET	/jugadores	Listar todos los jugadores
GET	/jugadores/:id	Ver detalle de un jugador

# Tecnologías Utilizadas:

Node.js

Express

Sequelize ORM

SQLite

Nodemon (para desarrollo)
