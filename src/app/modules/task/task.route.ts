import { Router } from "express";
import { TaskController } from "./task.controller";

export const taskRoutes = Router()

taskRoutes.post("/", TaskController.createTask)
taskRoutes.get("/", TaskController.getAllTask)
taskRoutes.post("/my-task", TaskController.myTask)
taskRoutes.patch("/:id", TaskController.updateTask)