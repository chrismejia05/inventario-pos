import { obtenerUsuarios, crearUsuario, loginUsuario, obtenerUsuarioId, actualizarUsuario, eliminarUsuario, cerrarSesion } from "../services/usuario.service.js";

export async function getUsuarios(req, res, next) {
    try {
        const usuarios = await obtenerUsuarios();

        res.status(200).json({
            ok: true,
            data: usuarios
        });

    } catch (error) {
        next(error);
    }
}

export async function postUsuario(req, res, next) {
    try {
        const usuario = await crearUsuario(req.body);
        res.status(201).json({
            ok: true,
            data: usuario
        });
    } catch (error) {
        next(error);
    }
}

export async function postLogin(req, res, next) {
    try {
        const { usuario, token } = await loginUsuario(req.body);
        res.status(200).json({
            ok: true,
            data: usuario,
            token
        });
    } catch (error) {
        next(error);
    }
}

export async function getUsuarioId(req, res, next) {
    try {
        const usuario = await obtenerUsuarioId(req.params.id);
        res.status(200).json({
            ok: true,
            data: usuario
        });
    } catch (error) {
        next(error);
    }
}

export async function putUsuario(req, res, next) {
    try {
        const usuario = await actualizarUsuario(req.params.id, req.body);
        res.status(200).json({
            ok: true,
            data: usuario
        });
    } catch (error) {
        next(error);
    }   
}

export async function deleteUsuario(req, res, next) {
    try {
        const usuario = await eliminarUsuario(req.params.id);
        res.status(200).json({
            ok: true,
            data: usuario
        });
    } catch (error) {
        next(error);
    }
}

export async function postLogout(req, res, next) {
    try {
        await cerrarSesion(req.token, req.usuario.exp);
        res.status(200).json({
            ok: true,
            mensaje: 'Sesión cerrada correctamente'
        });
    } catch (error) {
        next(error);
    }
}