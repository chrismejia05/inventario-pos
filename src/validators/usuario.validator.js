import { z } from 'zod';

export const RegistroUsuario = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  email: z
    .string()
    .trim()
    .email('El correo electrónico no es válido')
    .max(120, 'El correo electrónico no puede exceder 120 caracteres')
    .toLowerCase(),
  password: z
    .string()
    .trim()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(100, 'La contraseña no puede exceder 100 caracteres')
    .refine((password) => /[A-Z]/.test(password), {
      message: 'Debe contener al menos una mayúscula',
    })
    .refine((password) => /[a-z]/.test(password), {
      message: 'Debe contener al menos una minúscula',
    })
    .refine((password) => /[0-9]/.test(password), {
      message: 'Debe contener al menos un número',
    })
    .refine((password) => /[!@#$%^&*]/.test(password), {
      message: 'Debe contener al menos un carácter especial (!@#$%^&*)',
    }),
  rol: z
    .enum(['ADMIN', 'CAJERO'], 'El rol debe ser ADMIN o CAJERO')
    .default('CAJERO'),
  activo: z
    .boolean()
    .default(true),
});

export const LoginUsuario = z.object({
  email: z
    .string()
    .trim()
    .email('El correo electrónico no es válido')
    .toLowerCase(),
  password: z
    .string()
    .min(1, 'La contraseña es obligatoria'),
});

export const ActualizarUsuario = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .optional(),
  email: z
    .string()
    .trim()
    .email('El correo electrónico no es válido')
    .max(120, 'El correo electrónico no puede exceder 120 caracteres')
    .toLowerCase()
    .optional(),
  password: z
    .string()
    .trim()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(100, 'La contraseña no puede exceder 100 caracteres')
    .refine((password) => /[A-Z]/.test(password), {
      message: 'Debe contener al menos una mayúscula',
    })
    .refine((password) => /[a-z]/.test(password), {
      message: 'Debe contener al menos una minúscula',
    })
    .refine((password) => /[0-9]/.test(password), {
      message: 'Debe contener al menos un número',
    })
    .refine((password) => /[!@#$%^&*]/.test(password), {
      message: 'Debe contener al menos un carácter especial (!@#$%^&*)',
    })
    .optional(),
  rol: z
    .enum(['ADMIN', 'CAJERO'], 'El rol debe ser ADMIN o CAJERO')
    .optional(),
  activo: z
    .boolean()
    .optional(),
});