import { prisma } from "../../shared/prisma";
import bcrypt from 'bcryptjs';
import { JwtHelper } from '../../middlewares/jwtHelper';
import { Secret } from "jsonwebtoken";
import { IJWTPayload } from "../../types/common.type";

const Login = async (payload: { email: string, password: string }) => {
    const isuserexist = await prisma.user.findUniqueOrThrow({
        where: {
            email: payload.email,

        }
    });

    if (!isuserexist) {
        throw new Error('User does not exist');
    }
    //password check logic here
    const isPasswordMatch = await bcrypt.compare(payload.password, isuserexist.password)
    if (!isPasswordMatch) {
        throw new Error('Password is not correct');
    }

    const accessToken = JwtHelper.generateToken(
        { email: isuserexist.email, role: isuserexist.role },
        process.env.ACCESS_TOKEN_SECRET as Secret,
        process.env.ACCESS_TOKEN_EXPIRES_IN as string
    )
    const refreshToken = JwtHelper.generateToken(
        { email: isuserexist.email, role: isuserexist.role },
        process.env.REFRESH_TOKEN_SECRET as Secret,
        process.env.REFRESH_TOKEN_EXPIRES_IN as string
    )
    return {
        accessToken,
        refreshToken,
    }

};

const getMe = async (session: any) => {
    console.log(session);
    const accessToken = session.accessToken;
    const decodedData = JwtHelper.verifyToken(accessToken, process.env.ACCESS_TOKEN_SECRET as Secret) as IJWTPayload;
    const userData = await prisma.user.findUniqueOrThrow({
        where: {
            email: decodedData.email,
        }
    })

    const { id, email, role } = userData

    return {
        id,
        email,
        role
    }

}

export const AuthService = {
    Login,
    getMe

};