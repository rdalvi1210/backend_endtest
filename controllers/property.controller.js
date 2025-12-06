import property from "../models/property.model.js";

export const createProperty = async (req, res) => {
  const { title, location, pricePerNight, ownerId } = req.body;

  const newProperty = property({
    title,
    location,
    pricePerNight,
    ownerId,
  });

  await newProperty.save();

  return res.status(201).json({
    message: "Property Register Successfully",
    success: true,
    newProperty,
  });
};
