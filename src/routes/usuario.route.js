import Router from 'express';
import { validateBody } from '../middlewares/validateSchema.js';
import { RegistroUsuario, LoginUsuario} from '../validators/usuario.validator.js';
import { getUsuarios, postUsuario, postLogin } from '../controllers/usuario.controller.js';
import { verificarToken, verificarRol } from '../middlewares/auth.js';

const router = Router();

router.get('/', verificarToken, verificarRol('ADMIN'), getUsuarios);
router.post('/registro', verificarToken, verificarRol('ADMIN'), validateBody(RegistroUsuario), postUsuario);
router.post('/login', validateBody(LoginUsuario), postLogin);

export default router;