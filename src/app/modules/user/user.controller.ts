import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { UserService } from "./user.service";
import sendResponse from "../../shared/sendResponse";

const createSolver = catchAsync(async (req: Request, res: Response) => {
    const result = await UserService.createSolver(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User Created Successfully",
        data: result
    })
})
const createBuyer = catchAsync(async (req: Request, res: Response) => {
    const result = await UserService.createBuyer(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User Created Successfully",
        data: result
    })
})
const createAdmin = catchAsync(async (req: Request, res: Response) => {
    const result = await UserService.createAdmin(req.body)
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User Created Successfully",
        data: result
    })
})
const getAllUser = catchAsync(async (req: Request, res: Response) => {
    const result = await UserService.getAllUser()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User retrived Successfully",
        data: result
    })
})


export const UserController = {
    createSolver,
    createBuyer,
    createAdmin,
    getAllUser
}