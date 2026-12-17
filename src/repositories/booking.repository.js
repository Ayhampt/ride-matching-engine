import Booking from "../models/booking.model.js";
import { ConflictError, NotFoundError } from "../utils/error/app.error.js";

export async function createBookingRepository(bookingData) {
  const booking = new Booking(bookingData);
  await booking.save();
  return booking;
}

export async function updateBookingStatus(driverId, bookingId) {
  const existingBooking = await Booking.findById(bookingId);
  if (!existingBooking) {
    throw new NotFoundError("Booking not found");
  }

  const booking = await Booking.findOneAndUpdate(
    { _id: bookingId, driver: null, status: "pending" },
    { $set: { driver: driverId, status: "accepted" } },
    { new: true, runValidators: true },
  );
  if (!booking) {
    throw new ConflictError("Booking is no longer available");
  }

  return booking;
}
