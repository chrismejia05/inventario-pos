import { z } from 'zod';

export const Producto = z.object({
  codigoBarras: z
    .string()
    .trim()
    .min(3, 'El código de barras debe tener al menos 3 caracteres')
    .max(20, 'El código de barras no puede exceder 20 caracteres'),
  nombre: z
    .string()
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  precioCompra: z
    .number()
    .positive('El precio de compra debe ser mayor a 0'),
  precioVenta: z
    .number()
    .positive('El precio de venta debe ser mayor a 0'),
  stock: z
    .number()
    .int('El stock debe ser un número entero')
    .nonnegative('El stock no puede ser negativo')
    .default(0),
  activo: z
    .boolean()
    .default(true),
  categoriaId: z
    .number()
    .int('El ID de categoría debe ser un número entero')
    .positive('El ID de categoría es obligatorio'),
});