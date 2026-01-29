import { Request, Response } from "express"
import catchAsync from "../../shared/catchAsync"
import sendResponse from "../../shared/sendResponse"
import { BuyerService } from "./buyer.service"

const getAllUser = catchAsync(async (req: Request, res: Response) => {
    const result = await BuyerService.getAllBuyer()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Buyer retrived Successfully",
        data: result
    })
})

export const BuyerController={
    getAllUser
}