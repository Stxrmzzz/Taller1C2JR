# API Cards & Cards – Juego de Cartas

Backend desarrollado para la empresa **Cards & Cards**, inspirado en juegos como *Magic* o *Yu-Gi-Oh!*.  
Permite administrar cartas con su tipo elemental, nivel de poder, ciudad de origen e imagen asociada.

# Estructura del Proyecto:

card-game-api/
├── src/
│ ├── config/
│ │ └── database.js # Configuración de Sequelize y conexión SQLite
│ ├── controllers/ # Controladores de lógica CRUD
│ │ ├── carta.controller.js
│ │ ├── ciudad.controller.js
│ │ └── tipo.controller.js
│ ├── database/
│ │ └── db.js # Inicialización de modelos
│ ├── models/ # Definición de modelos Sequelize
│ │ ├── carta.js
│ │ ├── ciudad.js
│ │ └── tipo.js
│ └── routes/ # Endpoints de la API
│ ├── carta.routes.js
│ ├── ciudad.routes.js
│ └── tipo.routes.js
│
├── app.js # App principal de Express
├── server.js # Servidor HTTP
├── cardgame.sqlite # Base de datos (autogenerada)
├── package.json
└── .gitignore


# Modelos Principales:

**Ciudades**
Representa la ciudad de origen de cada carta.

| Campo | Tipo | Descripción |
|--------|------|-------------|
| id | Integer | Identificador único |
| nombre | String | Nombre de la ciudad |

**Tipos**
Representa el tipo elemental (fuego, agua, tierra, aire…).

| Campo | Tipo | Descripción |
|--------|------|-------------|
| id | Integer | Identificador único |
| nombre | String | Nombre del tipo |

**Cartas**
Representa las cartas del juego.

| Campo | Tipo | Descripción |
|--------|------|-------------|
| id | Integer | Identificador único |
| nombre | String | Nombre de la carta |
| tipoId | Integer | ID del tipo (FK) |
| ciudadId | Integer | ID de la ciudad (FK) |
| nivelPoder | Integer | Nivel de poder |
| imagen | String | URL de imagen asociada |

# Ejecución:

1️⃣ Instalar dependencias
npm install

2️⃣ Ejecutar el servidor en modo desarrollo
npm run dev

Alternativa (ejecución directa)
node server.js

El servidor se ejecutará en:
http://localhost:3000

# Endpoints Principales

Cartas:

Método	Endpoint	Descripción
GET	/api/cartas	Lista todas las cartas
GET	/api/cartas/:id	Detalle de una carta
POST	/api/cartas	Crear nueva carta
PUT	/api/cartas/:id	Actualizar carta
DELETE	/api/cartas/:id	Eliminar carta

Tipos:

Método	Endpoint	Descripción
GET	/api/tipos	Listar tipos
GET	/api/tipos/:id	Ver un tipo
POST	/api/tipos	Crear tipo
PUT	/api/tipos/:id	Actualizar tipo
DELETE	/api/tipos/:id	Eliminar tipo

Ciudades:

Método	Endpoint	Descripción
GET	/api/ciudades	Listar ciudades
GET	/api/ciudades/:id	Ver ciudad
POST	/api/ciudades	Crear ciudad
PUT	/api/ciudades/:id	Actualizar ciudad
DELETE	/api/ciudades/:id	Eliminar ciudad

Ejemplo de uso:

Crear un tipo
POST /api/tipos
{
  "nombre": "Fuego"
}

Crear una ciudad
POST /api/ciudades
{
  "nombre": "Tokio"
}

Crear una carta
POST /api/cartas
{
  "nombre": "Dragón Escarlata",
  "tipoId": 1,
  "ciudadId": 1,
  "nivelPoder": 90,
  "imagen": "https://example.com/dragon.jpg"
}


# Tecnologías Utilizadas:

Node.js

Express

Sequelize ORM

SQLite

Nodemon (para desarrollo)
