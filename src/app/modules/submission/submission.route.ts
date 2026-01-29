import { Router } from "express"
import auth from "../../middlewares/auth"
import { UserRole } from "@prisma/client"
import { SubmissionController } from "./submission.controller"

export const submissionRoutes = Router()


submissionRoutes.post("/", SubmissionController.createProject)
submissionRoutes.get("/", SubmissionController.getAllSubmission)
submissionRoutes.patch("/", SubmissionController.updatedSubmissionTask)
