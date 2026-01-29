import jwt, { Secret } from 'jsonwebtoken';


const generateToken = (payload: any, secret: Secret, expiresIn: string) => {
    const Token = jwt.sign(payload, secret as jwt.Secret, {
        algorithm: 'HS256',
        expiresIn
    } as jwt.SignOptions);

    return Token;

}

const verifyToken = (token: string, secret: Secret) => {
    try {
        return jwt.verify(token, secret as jwt.Secret);

    } catch (error) {
        throw new Error('Invalid token');
    }

}


export const JwtHelper = {
    generateToken,
    verifyToken
};