import { prisma } from "../../shared/prisma"

const getAllBuyer = async () => {
    const result = await prisma.buyer.findMany()
    return result
}

export const BuyerService = {
    getAllBuyer
}