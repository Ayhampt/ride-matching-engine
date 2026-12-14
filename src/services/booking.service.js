
import { createBookingRepository } from "../repositories/booking.repository.js";
import { calculateDistanceInKm } from "../utils/helper/distance.js";

const BASIC_FARE = 50;
const RATE_PER_KM = 10;
export async function createBookingService({ source, destination, passengerId }) {
  const distanceInKm = await calculateDistanceInKm(source, destination);
  console.log("distance",distanceInKm);
  
  const fare = BASIC_FARE + distanceInKm * RATE_PER_KM;
  const bookingData = {
    source,
    destination,
    passenger: passengerId,
    fare,
    status: "pending",
    distance : distanceInKm
  };
  return createBookingRepository(bookingData);
}
