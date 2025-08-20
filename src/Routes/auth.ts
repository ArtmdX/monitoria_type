import { Router } from "express";
import { authController } from "../Controllers/AuthController.js";

const router = Router();

router.post("/registro", authController.registrar.bind(authController));

router.post("/login", authController.login.bind(authController));

export default router;
