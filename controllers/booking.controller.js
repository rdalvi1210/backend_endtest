import booking from "../models/booking.model.js";
import property from "../models/property.model.js";
import user from "../models/user.model.js";

export const createBooking = async (req, res) => {
  try {
    const { propertyId, userId, startDate, endDate } = req.body;

    if (!propertyId || !userId || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields required" });
    }

    const userData = await user.findById(userId);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    if (userData.role !== "user") {
      return res.status(403).json({
        message: "Only users can book property",
      });
    }

    const prop = await property.findById(propertyId);
    if (!prop) {
      return res.status(404).json({ message: "Property not found" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return res
        .status(400)
        .json({ message: "End date must be after start date" });
    }

    const isBooked = await booking.findOne({
      propertyId,
      status: "booked",
      $or: [{ startDate: { $lte: end }, endDate: { $gte: start } }],
    });

    if (isBooked) {
      return res.status(400).json({
        message: "This property is already booked for the selected dates!",
      });
    }

    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * Number(prop.pricePerNight);

    const newBooking = await booking.create({
      propertyId,
      userId,
      startDate: start,
      endDate: end,
      totalPrice,
      status: "booked",
    });

    return res.status(201).json({
      message: "Booking successful!",
      booking: newBooking,
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};
