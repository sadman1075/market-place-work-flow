import { NextFunction, Request, Response } from "express";
import { JwtHelper } from "./jwtHelper";

const auth = (...roles: string[]) => async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            throw new Error("you are not authorized");
        }
        const verifiedUser = await JwtHelper.verifyToken(token, process.env.ACCESS_TOKEN_SECRET as string) as any;
        req.user = verifiedUser;



        if (roles.length && !roles.includes(verifiedUser.role)) {
            throw new Error("you are not authorized to access this route");
        }

        next();

    } catch (error) {
        next(error);
    }
}

export default auth;