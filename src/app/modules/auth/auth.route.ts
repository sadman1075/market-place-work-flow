import { Router } from "express";
import { AuthController } from "./auth.controller";

export const authRoutes = Router();

authRoutes.post('/login', AuthController.Login);
authRoutes.get('/me', AuthController.getMe)