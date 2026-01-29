import { prisma } from "../../shared/prisma"

const getAllAdmin = async () => {
    const result = await prisma.admin.findMany()
    return result
}

export const AdminService = {
    getAllAdmin
}