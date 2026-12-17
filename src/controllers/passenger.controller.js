import axios from "axios";
import logger from "../config/logger.config.js";
import {
  createBookingService,
  findNearbyDrivers,
} from "../services/booking.service.js";
import locationService from "../services/location.service.js";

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

  const driversIds = nearbyDrivers.map((driver) => driver[0]);

  const rideInfo = {
    source,
    destination,
    passengerId: req.user.id,
    estimatedFare: booking.fare,
    pickupTime: new Date().toISOString(),
  };

  try {
    await locationService.storeNotifiedDrivers(booking._id, driversIds);
    const notificationResponse = await axios.post(
      "http://localhost:3001/api/notify-drivers",
      {
        rideId: booking._id.toString(),
        rideInfo,
        driverIds: driversIds,
      },
    );
    console.log("Notification sent successfully", notificationResponse.data);
    return res.status(201).json({
      message: "Booking created successfully",
      booking,
      drivers: nearbyDrivers,
    });
  } catch (notificationError) {
    {
      console.log("failed to notify drivers:", notificationError.message);
    }

    return res.status(201).json({
      message: "Booking created successfully",
      booking,
      drivers: nearbyDrivers,
    });
  }
}
