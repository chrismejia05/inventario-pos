// 1. Middleware para capturar cualquier ruta que no exista 
export const notFoundHandler = (req, res, next) => {
    const error = Error(`Ruta no encontrada: ${req.originalUrl}`);
    error.status = 404;
    next(error);
};

// 2. Middleware global de errores 
export const errorHandler = (err, req, res, next) => { 

    const statusCode = err.status || 500;
    console.error(`[ERROR ${statusCode}]: ${err.message}`);

    res.status(statusCode).json({
    ok: false,
    mensaje: err.message || 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
    next(err)
};