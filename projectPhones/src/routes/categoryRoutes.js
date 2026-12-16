import { Router } from "express";
import categoryController from "../controllers/categoryController.js";

const router = Router();

router.post("/create", categoryController.Create);

export default router;