import Router from 'express';
import { validateBody } from '../middlewares/validateSchema.js';
import { Producto } from '../validators/producto.validator.js';
import { getProductos, postProducto, getProductoId, putProducto, deleteProducto } from '../controllers/producto.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.js';

const router = Router();

router.get('/', verificarToken, getProductos);
router.get('/:id', verificarToken, getProductoId);
router.post('/', verificarToken, verificarRol('ADMIN'), validateBody(Producto), postProducto);
router.put('/:id', verificarToken, verificarRol('ADMIN'), validateBody(Producto), putProducto);
router.delete('/:id', verificarToken, verificarRol('ADMIN'), deleteProducto);

export default router;