import { obtenerProductos, crearProducto, obtenerProductoId, actualizarProducto, eliminarProducto } from '../services/producto.service.js';

export async function getProductos(req, res, next) {
    try {
        const productos = await obtenerProductos();
        res.status(200).json({
            ok: true,
            data: productos,
        });
    } catch (error) {
        next(error);
    }
}

export async function postProducto(req, res, next) {
    try {
        const nuevoProducto = await crearProducto(req.body);
        res.status(201).json({
            ok: true,
            data: nuevoProducto,
        });
    } catch (error) {
        next(error);
    }
}

export async function getProductoId(req, res, next) {
    try {
        const producto = await obtenerProductoId(req.params.id);
        res.status(200).json({
            ok: true,
            data: producto,
        });
    } catch (error) {
        next(error);
    }
}

export async function putProducto(req, res, next) {
    try {
        const productoActualizado = await actualizarProducto(req.params.id, req.body);
        res.status(200).json({
            ok: true,
            data: productoActualizado,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteProducto(req, res, next) {
    try {``
        const productoEliminado = await eliminarProducto(req.params.id);
        res.status(200).json({
            ok: true,
            data: productoEliminado,
        });
    } catch (error) {
        next(error);
    }
}