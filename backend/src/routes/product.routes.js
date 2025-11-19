import { Router } from "express";
import { listProduk } from "../controllers/product.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.get("/", authMiddleware, listProduk);

export default router;
