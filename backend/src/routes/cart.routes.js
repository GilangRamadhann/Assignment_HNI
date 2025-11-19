import { Router } from "express";
import {
  tambahKeKeranjang,
  listKeranjang,
  hapusItemKeranjang,
} from "../controllers/cart.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.post("/", authMiddleware, tambahKeKeranjang);
router.get("/", authMiddleware, listKeranjang);
router.delete("/:id", authMiddleware, hapusItemKeranjang);

export default router;
