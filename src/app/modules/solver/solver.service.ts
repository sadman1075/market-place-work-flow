import { prisma } from "../../shared/prisma"

const getAllSolver = async () => {
    const result = await prisma.solver.findMany()
    return result
}

export const SolverService = {
    getAllSolver
}