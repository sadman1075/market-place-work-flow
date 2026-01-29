import { Request, Response } from "express"
import catchAsync from "../../shared/catchAsync"
import sendResponse from "../../shared/sendResponse"
import { AdminService } from "./admin.service"

const getAllAdmin = catchAsync(async (req: Request, res: Response) => {
    const result = await AdminService.getAllAdmin()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin retrived Successfully",
        data: result
    })
})

export const AdminController={
    getAllAdmin
}