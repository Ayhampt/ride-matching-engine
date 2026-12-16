import { InternalServerError } from "../utils/error/app.error.js";
import { updateLocation } from "../repositories/user.repository.js";
import locationService from "./location.service.js";

export async function updateLocationService(driverId, latitude, longitude) {
  try {
    await locationService.addDriverLocation(driverId, latitude, longitude);
    await updateLocation(driverId, {
      type : 'Point',
      coordinates : [longitude, latitude]
    });
  } catch (error) {
    throw new InternalServerError("Failed to update driver location", error);
  }
}
