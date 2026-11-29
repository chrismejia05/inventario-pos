import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());


// Ruta de salud 
app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: 'POS activo',
    entorno: process.env.NODE_ENV,
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;