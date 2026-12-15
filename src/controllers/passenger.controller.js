import logger from "../config/logger.config.js";
import { createBookingService } from "../services/booking.service.js";

export async function createBookingHandler(req, res) {
  try {
    const { source, destination } = req.body;
    //create a booking > persist a booking object in mongodb
    const booking  = await createBookingService({ source, destination, passengerId: req.user.id });

    //find the nearby driver >> using redis

    // notify the nearby driver about the booking >> using redis pub/sub
    res.source(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    logger.error("Error creating booking:", error);
  }
}
