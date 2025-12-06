import Router from "express";
import { registerUser } from "../controllers/user.controller.js";

const authRouter = Router();

authRouter.post("/register", registerUser);

export default authRouter;
