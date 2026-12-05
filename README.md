# Entrega Final - Backend III

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB** que implementa gestión de usuarios, mascotas, sesiones, adopciones y generación de datos mock, junto con documentación interactiva en **Swagger**, suite de **tests funcionales** y contenedorización con **Docker**.

---

## Enlaces del Proyecto

* **Repositorio Docker Hub:** [https://hub.docker.com/r/kaissel/entrega-final-backend3](https://hub.docker.com/r/kaissel/entrega-final-backend3)
* **Imagen publicada:** `kaissel/entrega-final-backend3:1.0.3`

---

## Tecnologías Utilizadas

* **Entorno y Framework:** Node.js (v22), Express
* **Base de Datos:** MongoDB Atlas / Mongoose
* **Documentación:** Swagger UI (`swagger-jsdoc`, `swagger-ui-express`)
* **Testing Funcional:** Mocha, Chai, Supertest
* **Contenedorización:** Docker & Docker Hub

---

## Estructura del Proyecto

```text
├── src/
│   ├── dao/models             # Modelos de Mongoose y capa de acceso a datos
│   ├── docs/            # Especificaciones OpenAPI/Swagger (módulo Users)
│   ├── routes/          # Rutas de la API (users, pets, sessions, adoptions, mocks)
│   └── app.js           # Punto de entrada de la aplicación
├── tests/
│   └── adoption.test.js # Tests funcionales para /api/adoptions
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
└── README.md

## instalacion y ejecucion local

git clone https://github.com/lautaro-baez/entrega-final-backend-III.git
cd backend-entrega-final-L.Baez
npm install
npm start
npm test

docker pull kaissel/entrega-final-backend3:1.0.3
docker run -p 8080:8080 -e PORT=8080 -e MONGO_URL="mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/<nombre_bd>?retryWrites=true&w=majority" kaissel/entrega-final-backend3:1.0.3