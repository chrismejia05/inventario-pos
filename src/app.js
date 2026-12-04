import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import prisma from './config/db.js';
import categoriaRoutes from './routes/categoria.route.js';
import productoRoutes from './routes/producto.route.js';
import usuarioRoutes from './routes/usuario.route.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());


app.get('/api/health', async (req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      ok: true,
      mensaje: 'POS activo y conectado a SQL Server',
      entorno: process.env.NODE_ENV,
    });
  } catch (error) {
    next(error); 
  }
});

app.use('/api/categorias', categoriaRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;