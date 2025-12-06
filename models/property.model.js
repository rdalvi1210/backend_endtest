import { model, Schema } from "mongoose";

const propertySchema = Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    pricePerNight: { type: String, required: true },
    ownerId: { type: Schema.ObjectId, required: true, ref: "user" },
  },
  { timestamps: true }
);
const property = model("property", propertySchema);

export default property;
