import express, { Application, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import globalErrorHandler from './app/middlewares/globalErrorHandler';
import notFound from './app/middlewares/notFound';
import { userRoutes } from './app/modules/user/user.route';
import cookieParser from 'cookie-parser';
import { solverRoutes } from './app/modules/solver/solver.route';
import { buyerRoutes } from './app/modules/buyer/buyer.route';
import { adminRoutes } from './app/modules/admin/admin.route';
import { authRoutes } from './app/modules/auth/auth.route';
import { projectRoutes } from './app/modules/project/project.route';
import { projectRequestRoutes } from './app/modules/projectRequest/projectRequest.route';
import { taskRoutes } from './app/modules/task/task.route';
import { submissionRoutes } from './app/modules/submission/submission.route';
import dotenv from "dotenv";
dotenv.config();

const app: Application = express();
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

//parser
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/user", userRoutes)
app.use("/api/v1/solver", solverRoutes)
app.use("/api/v1/buyer", buyerRoutes)
app.use("/api/v1/admin", adminRoutes)
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/project", projectRoutes)
app.use("/api/v1/project-request", projectRequestRoutes)
app.use("/api/v1/task", taskRoutes)
app.use("/api/v1/submission", submissionRoutes)


app.get('/', (req: Request, res: Response) => {
    res.send({
        Message: "marketplace workflow server is running.."
    })
});


app.use(globalErrorHandler);

app.use(notFound);

export default app;