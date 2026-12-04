import prisma from '../config/db.js';   
import { AppError } from '../utils/appError.js';

async function CategoriaExiste(categoriaId) {
  const categoriaExiste = await prisma.categoria.findUnique({
  where: { id: categoriaId },
  });

  if (!categoriaExiste) throw new AppError('La categoría especificada no existe', 404);
}

export async function obtenerProductos() {

  return await prisma.producto.findMany({
    orderBy: { id: 'asc' },
    include: { categoria: { select: { id: true, nombre: true } } }
  });
}

export async function crearProducto({ codigoBarras, nombre, precioCompra, precioVenta, stock, activo, categoriaId }) {

  await CategoriaExiste(categoriaId);

  const Producto = await prisma.producto.findUnique({
    where: { codigoBarras },
  });

  if (Producto) throw new AppError('Ya existe un Producto con ese código de barras', 409);

  return await prisma.producto.create({
    data: {
      codigoBarras,
      nombre,
      precioCompra,
      precioVenta,
      stock,
      activo,
      categoriaId,
    },
  });
}

export async function obtenerProductoId(id) {

    const productoId = Number(id);

    if (Number.isNaN(productoId)) throw new AppError('El ID del producto debe ser un número válido', 400);

    const producto = await prisma.producto.findUnique({
        where: { id: productoId },
        include: { categoria: { select: { id: true, nombre: true } } }
    });

    if (!producto) throw new AppError('Producto no encontrado', 404);

    return producto;
}

export async function actualizarProducto(id, { codigoBarras, nombre, precioCompra, precioVenta, stock, activo, categoriaId }) {

  await CategoriaExiste(categoriaId);

  const producto = await obtenerProductoId(id);

  const codigoBarrasRepetido = await prisma.producto.findUnique({
    where: { codigoBarras },
  });

  if (codigoBarrasRepetido && codigoBarrasRepetido.id !== producto.id) throw new AppError('Ya existe otro Producto con ese código de barras', 409); 
  return await prisma.producto.update({
    where: { id: producto.id },
    data: {
      codigoBarras,
      nombre,
      precioCompra,
      precioVenta,
      stock,
      activo,
      categoriaId,
    },
  });
}

export async function eliminarProducto(id) {

  const producto = await obtenerProductoId(id);
  
  return await prisma.producto.delete({
    where: { id: producto.id },
  });
}