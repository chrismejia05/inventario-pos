import Router from "express";
import { validateBody } from "../middlewares/validateSchema.js";   
import { Categoria } from "../validators/categoria.validator.js";
import { getCategorias, postCategoria, getCategoriaId, putCategoria, deleteCategoria} from "../controllers/categoria.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.js";

const router = Router();

router.get("/", verificarToken, getCategorias);
router.get("/:id", verificarToken, getCategoriaId);
router.post("/", verificarToken, verificarRol("ADMIN"), validateBody(Categoria), postCategoria);
router.put("/:id", verificarToken, verificarRol("ADMIN"), validateBody(Categoria), putCategoria);
router.delete("/:id", verificarToken, verificarRol("ADMIN"), deleteCategoria);

export default router;