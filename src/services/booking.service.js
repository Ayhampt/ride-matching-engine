import { createBookingRepository } from "../repositories/booking.repository.js";
import { calculateDistanceInKm } from "../utils/helper/distance.js";
import locationService from "./location.service.js";
import { BadRequestError } from "../utils/error/app.error.js";

const BASIC_FARE = 50;
const RATE_PER_KM = 10;
export async function createBookingService({ source, destination, passengerId }) {
  const distanceInKm = await calculateDistanceInKm(source, destination);

  const fare = BASIC_FARE + distanceInKm * RATE_PER_KM;
  const bookingData = {
    source,
    destination,
    passenger: passengerId,
    fare,
    status: "pending",
    distance: distanceInKm,
  };
  return createBookingRepository(bookingData);
}

export async function findNearbyDrivers(location, radius = 5) {
  const { latitude, longitude } = location ?? {};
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
    throw new BadRequestError("A valid pickup location is required");
  }

  const radiusKm = Number(radius);
  if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
    throw new BadRequestError("Search radius must be a positive number");
  }

  return locationService.findNearbyDriversLocation(
    longitude,
    latitude,
    radiusKm,
  );
}