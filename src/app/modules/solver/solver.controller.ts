import { Request, Response } from "express"
import catchAsync from "../../shared/catchAsync"
import sendResponse from "../../shared/sendResponse"
import { SolverService } from "./solver.service"

const getAllUser = catchAsync(async (req: Request, res: Response) => {
    const result = await SolverService.getAllSolver()
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Solver retrived Successfully",
        data: result
    })
})

export const SolverController={
    getAllUser
}