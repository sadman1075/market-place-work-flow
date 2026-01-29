import { Router } from "express";
import auth from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { ProjecRequestController } from "./projectRequest.controller";

export const projectRequestRoutes=Router()

projectRequestRoutes.post("/",ProjecRequestController.createProjectRequest)
projectRequestRoutes.get("/", ProjecRequestController.getAllProjectRequest)
