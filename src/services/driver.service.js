import {
  ForbiddenError,
  InternalServerError,
} from "../utils/error/app.error.js";
import {updateLocation} from "../repositories/user.repository.js";
import locationService from "./location.service.js";
import {updateBookingStatus} from "../repositories/booking.repository.js";

export async function updateLocationService(driverId, latitude, longitude) {
  try {
    await locationService.addDriverLocation(driverId, latitude, longitude);
    await updateLocation(driverId, {
      type: "Point",
      coordinates: [longitude, latitude],
    });
  } catch (error) {
    throw new InternalServerError("Failed to update driver location", error);
  }
}

export async function updateBookingStatusService(driverId, bookingId) {
  const wasNotified = await locationService.isDriverNotified(
    bookingId,
    driverId,
  );
  if (!wasNotified) {
    throw new ForbiddenError("You were not notified about this booking");
  }

  return updateBookingStatus(driverId, bookingId);
}
