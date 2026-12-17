import { updateLocationService } from "../services/driver.service.js";
import { BadRequestError } from "../utils/error/app.error.js";
import { updateBookingStatusService } from "../services/driver.service.js";

export async function updateLocationHandler(req, res) {
  const { latitude, longitude } = req.body ?? {};
  if (
    typeof latitude !== "number" ||
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90 ||
    typeof longitude !== "number" ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180
  ) {
    throw new BadRequestError("Valid latitude and longitude are required");
  }

  await updateLocationService(req.user.id, latitude, longitude);

  return res.status(200).json({ message: "Location updated successfully" });
}

export async function updateBookingStatusHandler(req, res) {
  const { bookingId } = req.body ?? {};
  if (!bookingId) {
    throw new BadRequestError("Booking ID is required");
  }
  await updateBookingStatusService(req.user.id, bookingId);

  return res.status(200).json({ message: "Booking status updated successfully" });
}
