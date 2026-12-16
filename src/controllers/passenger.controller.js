import logger from "../config/logger.config.js";
import {
  createBookingService,
  findNearbyDrivers,
} from "../services/booking.service.js";

export async function createBookingHandler(req, res) {
  const { source, destination } = req.body ?? {};
  const booking = await createBookingService({
    source,
    destination,
    passengerId: req.user.id,
  });

  const nearbyDrivers = await findNearbyDrivers(source);
  logger.info("Nearby drivers found for booking", {
    bookingId: booking.id,
    count: nearbyDrivers.length,
    drivers: nearbyDrivers,
  });

  return res.status(201).json({
    message: "Booking created successfully",
    booking,
    drivers: nearbyDrivers,
  });
}
