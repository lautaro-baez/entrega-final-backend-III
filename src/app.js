import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUiExpress from 'swagger-ui-express';
import mocksRouter from './routes/mocks.router.js';
import adoptionRouter from './routes/adoption.router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Entrega Final Backend III',
      version: '1.0.0',
      description: 'API con Mocks, Adopciones y documentación Swagger'
    }
  },
  apis: ['./src/docs/*.yaml']
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

if (MONGO_URL) {
  mongoose.connect(MONGO_URL)
    .then(() => console.log('Conectado exitosamente a MongoDB'))
    .catch(error => console.error('Error al conectar a MongoDB:', error.message));
}

app.use('/api/mocks', mocksRouter);
app.use('/api/adoptions', adoptionRouter);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});

export default app;