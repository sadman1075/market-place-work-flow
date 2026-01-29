import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { IJWTPayload } from "../../types/common.type";
import { ProjecRequestService } from "./projectRequest.service";
import sendResponse from "../../shared/sendResponse";

const createProjectRequest = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    const user=req.user
    const result = await ProjecRequestService.createProjectRequest(user as IJWTPayload,req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "project request successfully!",
        data: result
    });
})


const getAllProjectRequest = catchAsync(async (req: Request, res: Response) => {
    const result = await ProjecRequestService.getAllProjectRequest()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "project request retrived successfully!",
        data: result
    });
})




export const ProjecRequestController={
    createProjectRequest,
    getAllProjectRequest
}