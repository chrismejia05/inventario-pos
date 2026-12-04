import { z } from 'zod';

export const Categoria = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(80, 'El nombre no puede exceder 80 caracteres'),
  descripcion: z
    .string()
    .trim()
    .max(255, 'La descripción no puede exceder 255 caracteres')
    .optional(),
});
