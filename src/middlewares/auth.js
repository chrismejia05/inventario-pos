import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';
import { AppError } from '../utils/appError.js';

export async function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) return next(new AppError('Acceso denegado: token no proporcionado', 401));

  const token = authHeader.split(' ')[1]; // Extrae el token del encabezado de autorización

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });

    const revocado = await prisma.tokenRevocado.findUnique({
      where: { token },
    });

    if (revocado) return next(new AppError('Token revocado: la sesión ya fue cerrada', 401));

    req.usuario = decoded; // Guarda { id, rol } para usarlo en siguientes middlewares o controladores
    req.token = token;

    next();
  } catch (error) {
    next(new AppError('Token inválido o expirado', 401));
  }
}

export function verificarRol(...rolesPermitidos) {
  return (req, res, next) => {

    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return next(
        new AppError('No tienes permisos suficientes para realizar esta acción', 403)
      );
    }
    next();
  };
}

