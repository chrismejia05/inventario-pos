import prisma from '../config/db.js';
import { AppError } from '../utils/appError.js';

export async function obtenerCategorias() {
  return await prisma.categoria.findMany({
    orderBy: { id: 'asc' },
  });
}

export async function crearCategoria({ nombre, descripcion }) {
  const categoria = await prisma.categoria.findUnique({
    where: { nombre },
  });

  if (categoria) throw new AppError('Ya existe una categoría con ese nombre', 409);

  return await prisma.categoria.create({
    data: {
      nombre,
      descripcion,
    },
  });
}

export async function obtenerCategoriaId(id) {
  const categoriaId = Number(id);
  
  if (Number.isNaN(categoriaId)) throw new AppError('El ID de la categoría debe ser un número válido', 400);

  const categoria = await prisma.categoria.findUnique({
    where: { id: categoriaId },
  });

  if (!categoria) throw new AppError('Categoría no encontrada', 404);

  return categoria;
}

export async function actualizarCategoria(id, { nombre, descripcion }) {
  
  const categoria = await obtenerCategoriaId(id);

  const nombreRepetido = await prisma.categoria.findUnique({
    where: { nombre },
  });

  if (nombreRepetido && nombreRepetido.id !== categoria.id) throw new AppError('Ya existe otra categoría con ese nombre', 409); // error 409 para datos duplicados


  return await prisma.categoria.update({
    where: { id: categoria.id },
    data: {
      nombre,
      descripcion,
    },
  });
}

export async function eliminarCategoria(id) {

  const categoria = await obtenerCategoriaId(id);

  return await prisma.categoria.delete({
    where: { id: categoria.id },
  });
}
 