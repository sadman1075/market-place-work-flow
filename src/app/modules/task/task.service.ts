import { prisma } from "../../shared/prisma"

const createTask = async (payload: any) => {

    const result = await prisma.task.create({
        data: payload
    })


    return result

}


const getAllTask = async () => {
    const result = await prisma.task.findMany({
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

const mytask = async (payload:any) => {

    const solverinfo=await prisma.solver.findUniqueOrThrow({
        where:{
            email:payload.email
        }
    })

    const solverId=solverinfo.id;

    const result=await prisma.task.findMany({
        where:{
            project:{
                solverId:solverId
            }
        },
        include:{
            project:{
                include:{
                    buyer:true
                }
            }
        }
    })

    return result
}

const updateTask = async (id: string, payload: any) => {
    const result = await prisma.task.update({
        where: {
            id: id
        },
        data: payload
    })

    return result
}


export const TaskService = {
    createTask,
    getAllTask,
    updateTask,
    mytask
}