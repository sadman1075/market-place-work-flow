import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { ProjectService } from "./project.service";
import sendResponse from "../../shared/sendResponse";
import { IJWTPayload } from "../../types/common.type";

const createProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    const user=req.user
    const result = await ProjectService.createProject(user as IJWTPayload,req.body)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "project created successfully!",
        data: result
    });
})
const getAllProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    
    const result = await ProjectService.getAllProject()


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "projects retrived successfully!",
        data: result
    });
})
const AllProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    
    const result = await ProjectService.AllProject()


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "projects retrived successfully!",
        data: result
    });
})
const getMyProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    
    const result = await ProjectService.getMyProject(req.body)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "My projects retrived successfully!",
        data: result
    });
})
const updateProject = catchAsync(async (req: Request &{user?:IJWTPayload}, res: Response) => {
    
    const result = await ProjectService.updateProject(req.body)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "projects updated successfully!",
        data: result
    });
})


export const ProjectController = {
    createProject,
    getAllProject,
    updateProject,
    AllProject,
    getMyProject
}