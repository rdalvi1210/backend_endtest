import { model, Schema } from "mongoose";

const userSchema = Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: "user", required: true },
});

const user = model("user", userSchema);


export default user;
