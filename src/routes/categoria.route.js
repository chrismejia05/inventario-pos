import Router from "express";
import { validateBody } from "../middlewares/validateSchema.js";   
import { Categoria } from "../validators/categoria.validator.js";
import { getCategorias, postCategoria, getCategoriaId, putCategoria, deleteCategoria} from "../controllers/categoria.controller.js";

const router = Router();

router.get("/", getCategorias);
router.get("/:id", getCategoriaId);
router.post("/", validateBody(Categoria), postCategoria);
router.put("/:id", validateBody(Categoria), putCategoria);
router.delete("/:id", deleteCategoria);

export default router;