import { UserRole } from "@prisma/client";
import { prisma } from "../../shared/prisma"
import bcrypt from 'bcryptjs';

const createSolver = async (payload: any) => {
   
   
    const hashedPassword = await bcrypt.hash(payload.password, Number(process.env.SALT_ROUNDS));

    const result = await prisma.$transaction(async (tnx) => {

        await tnx.user.create({
            data: {
                email: payload.solver.email,
                password: hashedPassword
            }
        })

        return await tnx.solver.create({
            data: payload.solver
        })

    })

    return result

}
const createBuyer = async (payload: any) => {

     console.log(payload);

    const hashedPassword = await bcrypt.hash(payload.password, Number(process.env.SALT_ROUNDS));

    const result = await prisma.$transaction(async (tnx) => {

        await tnx.user.create({
            data: {
                email: payload.buyer.email,
                password: hashedPassword,
                role:UserRole.BUYER
            }
        })

        return await tnx.buyer.create({
            data: payload.buyer
        })

    })

    return result

}
const createAdmin = async (payload: any) => {
    const hashedPassword = await bcrypt.hash(payload.password, Number(process.env.SALT_ROUNDS));

    const result = await prisma.$transaction(async (tnx) => {

        await tnx.user.create({
            data: {
                email: payload.admin.email,
                password: hashedPassword,
                role:UserRole.ADMIN
            }
        })

        return await tnx.admin.create({
            data: payload.admin
        })

    })

    return result

}


const getAllUser = async () => {
    const result = await prisma.user.findMany({
        include:{
            solver:true,
            buyer:true,
            admin:true

        }
    })
    return result
}

export const UserService = {
    createSolver,
    createBuyer,
    createAdmin,
    getAllUser
}