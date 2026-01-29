import { Router } from "express";
import { BuyerController } from "./buyer.controller";

export const buyerRoutes=Router()


buyerRoutes.get("/",BuyerController.getAllUser)