import { Router } from "express";
import ProductController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = Router();

router.get("/", ProductController.GetAll);
router.get("/:id", ProductController.GetOne);
router.post("/create", auth.authUser, admin.checkAdmin, ProductController.Create);
router.put("/update/:id", auth.authUser, admin.checkAdmin, ProductController.Update);
router.delete("/delete/:id", auth.authUser, admin.checkAdmin, ProductController.Delete);

export default router;