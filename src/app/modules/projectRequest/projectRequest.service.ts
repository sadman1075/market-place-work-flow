import { UserRole } from "@prisma/client"
import { prisma } from "../../shared/prisma"
import { IJWTPayload } from "../../types/common.type"

const createProjectRequest = async (user: IJWTPayload, payload: any) => {

    if (!(payload.role === UserRole.SOLVER)) {
        throw new Error("You are not authorized")
    }
    const solverinfo = await prisma.solver.findUniqueOrThrow({
        where: {
            email: payload.email
        }
    })

    const solverId = solverinfo.id

    const project = {
        solverId: solverId,
        projectId: payload.projectId,
    }

    console.log(project);
    const result = await prisma.projectRequest.create({
        data: project
    })

    return result
}

const getAllProjectRequest = async () => {
    const result = await prisma.projectRequest.findMany({
        where: {
            project: {
                status: "OPEN"
            }
        },
        include: {
            project: {
                include: {
                    solver: true
                }
            }
        }
    })
    return result
}



export const ProjecRequestService = {
    createProjectRequest,
    getAllProjectRequest
}