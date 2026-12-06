import Router from 'express';
import { validateBody } from '../middlewares/validateSchema.js';
import { RegistroUsuario, LoginUsuario, ActualizarUsuario } from '../validators/usuario.validator.js';
import { getUsuarios, postUsuario, postLogin, getUsuarioId, putUsuario, deleteUsuario, postLogout  } from '../controllers/usuario.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.js';

const router = Router();

router.get('/', verificarToken, verificarRol('ADMIN'), getUsuarios);
router.get('/:id', verificarToken, verificarRol('ADMIN'), getUsuarioId);
router.post('/registro', verificarToken, verificarRol('ADMIN'), validateBody(RegistroUsuario), postUsuario);
router.post('/login', validateBody(LoginUsuario), postLogin);
router.post('/logout', verificarToken, postLogout);
router.put('/:id', verificarToken, verificarRol('ADMIN'), validateBody(ActualizarUsuario), putUsuario);
router.delete('/:id', verificarToken, verificarRol('ADMIN'), deleteUsuario);

export default router;