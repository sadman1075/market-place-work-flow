import { Router } from "express";
import { SolverController } from "./solver.controller";

export const solverRoutes = Router()

solverRoutes.get("/", SolverController.getAllUser)