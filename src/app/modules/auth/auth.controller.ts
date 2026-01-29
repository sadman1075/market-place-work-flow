import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import sendResponse from "../../shared/sendResponse";

const Login = catchAsync(async (req: Request, res: Response) => {
    //login logic here
    const result = await AuthService.Login(req.body);
    const { accessToken, refreshToken } = result;

    res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000
    });

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 90 * 24 * 60 * 60 * 1000
    });

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Login successful',
        data: result
    });
})

const getMe = catchAsync(async (req: Request, res: Response) => {
    console.log(req.cookies);
    const userSession = req.cookies
    const result = await AuthService.getMe(userSession)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "user info retrived successfully!",
        data: result
    });
})

export const AuthController = {
    Login,
    getMe
};