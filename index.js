import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import mainRouter from "./routes/route.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1", mainRouter);
// app.get("/", (req, res) => {
//   res.send("Hello");
// });

mongoose
  .connect(process.env.MONGO_URI)
  .then((res) => console.log("Connected to Db"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Server listing on port ${process.env.PORT}`);
});
