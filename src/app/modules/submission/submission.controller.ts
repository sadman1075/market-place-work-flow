import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { SubmissionService } from "./submission.service";
import { IJWTPayload } from "../../types/common.type";
import sendResponse from "../../shared/sendResponse";

const createProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    const user=req.user
    const result = await SubmissionService.createSubmission(user as IJWTPayload,req.body)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "submitted successfully!",
        data: result
    });
})
const getAllSubmission = catchAsync(async (req: Request, res: Response) => {
    const result = await SubmissionService.getAllSubmission()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Submitted retrived successfully!",
        data: result
    });
})
const updatedSubmissionTask = catchAsync(async (req: Request, res: Response) => {
    const result = await SubmissionService.updatedSubmissionTask(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "updated successfully!",
        data: result
    });
})

export const SubmissionController={
    createProject,
    updatedSubmissionTask,
    getAllSubmission
}