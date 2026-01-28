import {
  registeraja,
  bacaSemua,
  perbaruiSatu,
  hapusSatu,
  loginaja,
} from "../controllers/userController.js";
import express from "express";
import auth from "../middleware/auth.js";
import validation from "../middleware/validation.js";
import schema from "../models/userSchema.js";

const router = express.Router();

//public routes
router.post("/daftar", validation(schema), registeraja);
router.post("/login", validation(schema), loginaja);

//protected routes
router.get("/baca", auth, bacaSemua);
router.put("/ganti/:id", auth, perbaruiSatu);
router.delete("/hapus/:id", auth, hapusSatu);

export default router;
