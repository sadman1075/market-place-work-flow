import { Router } from "express";
import { ProjectController } from "./project.controller";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";

export const projectRoutes=Router()

projectRoutes.post("/", ProjectController.createProject)
projectRoutes.get("/",ProjectController.getAllProject)
projectRoutes.get("/all",ProjectController.AllProject)
projectRoutes.post("/my-project",ProjectController.getMyProject)
projectRoutes.patch("/",ProjectController.updateProject)