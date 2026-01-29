import { UserRole } from "@prisma/client"
import { prisma } from "../../shared/prisma"
import { IJWTPayload } from "../../types/common.type"
import { title } from "process";

const createProject = async (user: IJWTPayload, payload: any) => {
    console.log(payload.role);

    if (!(payload.role === UserRole.BUYER)) {

        throw new Error("You are not authorized")
    }
    const buyerinfo = await prisma.buyer.findUniqueOrThrow({
        where: {
            email: payload.email
        }
    })

    const buyerId = buyerinfo.id

    const project = {
        buyerId: buyerId,
        title: payload.title,
        description: payload.description
    }

    console.log(project);

    const result = await prisma.project.create({
        data: project
    })

    return result
}

const getAllProject = async () => {
    const result = await prisma.project.findMany({
        where: {
            status: "OPEN"
        },
        include: {
            requests: true
        }
    })
    return result
}
const getMyProject = async (payload: any) => {
    if (payload.role === "BUYER") {
        const buyerInfo = await prisma.buyer.findUnique({
            where: {
                email: payload.email
            }
        })

        const buyerId = buyerInfo?.id;
        const result = await prisma.project.findMany({
            where: {
                buyerId: buyerId
            },
            include: {
                solver:true
            }
        })
        return result
    }

    else if (payload.role === "SOLVER") {

        const solverInfo = await prisma.solver.findUnique({
            where: {
                email: payload.email
            }
        })

        const solverId = solverInfo?.id;
        const result = await prisma.project.findMany({
            where: {
                solverId: solverId
            },
            include: {
                buyer:true
            }
        })
        return result

    }


}
const AllProject = async () => {
    const result = await prisma.project.findMany({
        include: {
            requests: true
        }
    })
    return result
}


const updateProject = async (payload: any) => {
    const result = await prisma.project.update({
        where: {
            id: payload.projectId
        },
        data: {
            status: "ASSIGNED",
            solverId: payload.solverId
        }
    })

    return result
}

export const ProjectService = {
    createProject,
    getAllProject,
    updateProject,
    AllProject,
    getMyProject
}