import Booking from "../models/booking.model.js";

export async function createBookingRepository(bookingData) {
  const booking = new Booking(bookingData);
  await booking.save();
  return booking;
}
