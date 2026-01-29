import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import { TaskService } from "./task.service";

const createTask = catchAsync(async (req: Request, res: Response) => {

    const result = await TaskService.createTask(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "task created successfully!",
        data: result
    });
})


const getAllTask = catchAsync(async (req: Request, res: Response) => {
    const result = await TaskService.getAllTask()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "task created successfully!",
        data: result
    });
})
const myTask = catchAsync(async (req: Request, res: Response) => {
    const result = await TaskService.mytask(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "task created successfully!",
        data: result
    });
})
const updateTask = catchAsync(async (req: Request, res: Response) => {
    const id=req.params.id
    const result = await TaskService.updateTask(id,req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "task updated successfully!",
        data: result
    });
})


export const TaskController = {
    createTask,
    getAllTask,
    updateTask,
    myTask
}