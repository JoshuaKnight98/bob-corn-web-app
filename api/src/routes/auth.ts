import { AuthController } from "@controllers/auth.controller";
import express from "express";

const authRouter = express.Router();

authRouter.post("/login",  AuthController.login)

export { authRouter };