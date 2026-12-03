import * as z from "zod";

export const Categoria = z.object({
    nombre: z.string().trim().min(3).max(80),
    descripcion: z.string().max(255).optional()    
});
