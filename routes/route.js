import Router from "express";
import authRouter from "./auth.route.js";
import propertyRouter from "./property.route.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/property", propertyRouter);

export default mainRouter;
