import { Router } from "express";
import { AdminController } from "./admin.controller";

export const adminRoutes = Router()


adminRoutes.get("/", AdminController.getAllAdmin)