import { Router } from "express";
import reviewController from "../controllers/reviewController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.post("/create", auth.authUser, reviewController.CreateReview);

export default router;