import Router from 'express';
import { validateBody } from '../middlewares/validateSchema.js';
import { Producto } from '../validators/producto.validator.js';
import { getProductos, postProducto, getProductoId, putProducto, deleteProducto } from '../controllers/producto.controller.js';

const router = Router();

router.get('/', getProductos);
router.get('/:id', getProductoId);
router.post('/', validateBody(Producto), postProducto);
router.put('/:id', validateBody(Producto), putProducto);
router.delete('/:id', deleteProducto);

export default router;