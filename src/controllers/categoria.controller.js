import { obtenerCategorias, crearCategoria, obtenerCategoriaId, actualizarCategoria, eliminarCategoria } from '../services/categoria.service.js';

export async function getCategorias(req, res, next) {
  try {
    const categorias = await obtenerCategorias();
    res.status(200).json({
      ok: true,
      data: categorias,
    });
  } catch (error) {
    next(error);
  }
}

export async function postCategoria(req, res, next) {
  try {
    const nuevaCategoria = await crearCategoria(req.body);
    res.status(201).json({
      ok: true,
      data: nuevaCategoria,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCategoriaId(req, res, next) {
  try {
    const categoria = await obtenerCategoriaId(req.params.id);
    res.status(200).json({
      ok: true,
      data: categoria,
    });
  } 
  catch (error) {
    next(error);
  }
}

export async function putCategoria(req, res, next) {
  try {
    const categoriaAcutalizada = await actualizarCategoria(req.params.id, req.body);
    res.status(200).json({
      ok: true,
      data: categoriaAcutalizada,
    });
  } 
  catch (error) {
    next(error);
  }
}

export async function deleteCategoria(req, res, next) {
  try {
    const categoriaEliminada = await eliminarCategoria(req.params.id);
    res.status(200).json({
      ok: true,
      data: categoriaEliminada,
    });
  }
  catch (error) {
    next(error);
  }
}