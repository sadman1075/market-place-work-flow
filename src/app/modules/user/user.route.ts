import { Router } from "express";
import { UserController } from "./user.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";

export const userRoutes = Router()


userRoutes.post("/create-solver", UserController.createSolver)
userRoutes.post("/create-buyer", UserController.createBuyer)
userRoutes.post("/create-admin", UserController.createAdmin)
userRoutes.get("/", UserController.getAllUser)