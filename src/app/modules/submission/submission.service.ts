import { UserRole } from "@prisma/client"
import { IJWTPayload } from "../../types/common.type"
import { prisma } from "../../shared/prisma"

const createSubmission = async (user: IJWTPayload, payload: any) => {



    if (!(payload.role === UserRole.SOLVER)) {
        throw new Error("You are not authorized")
    }
    const solverinfo = await prisma.solver.findUniqueOrThrow({
        where: {
            email: payload.email
        }
    })

    const solverId = solverinfo.id

    const submission = {
        solverId: solverId,
        taskId: payload.taskId,
        fileUrl: payload.fileUrl
    }


    const result = await prisma.submission.create({
        data: submission
    })

    return result
}

const getAllSubmission = async () => {
    const result = await prisma.submission.findMany({
        where: {
            accepted: false
        },
        include: {
            task: {
                include: {
                    project: {
                        include: {
                            solver: true
                        }
                    }
                }
            }

        }
    })
    return result
}


const updatedSubmissionTask = async (payload: any) => {
    console.log(payload.submissionId);
    const result = await prisma.submission.update({
        where: {
            id: payload.submissionId,
            
              // ✅ only string
        },
        data: {
            accepted: true     // ✅ update here
        }
    });

    return result
}


export const SubmissionService = {
    createSubmission,
    updatedSubmissionTask,
    getAllSubmission
}