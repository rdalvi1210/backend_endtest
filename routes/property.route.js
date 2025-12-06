import Router from "express";
import { createBooking } from "../controllers/booking.controller.js";
import { createProperty } from "../controllers/property.controller.js";

const propertyRouter = Router();

propertyRouter.post("/createProperty", createProperty);
propertyRouter.post("/bookProperty", createBooking);

export default propertyRouter;
