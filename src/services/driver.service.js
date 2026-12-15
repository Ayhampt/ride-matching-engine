import { InternalServerError } from "../utils/error/app.error.js";
import { updateLocation } from "../repositories/user.repository.js";
import locationService from "./location.service.js";

export async function updateLocationService(driverId, latitude, longitude) {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  try {
    // update the driver's location in the redis
    await locationService.addDriverLocation(driverId, lat, lng);
    // update the driver's location in the database
    await updateLocation(driverId, {
      type : 'Point',
      coordinates : [lng, lat]
    });
  } catch (error) {
    throw new InternalServerError("Failed to update driver location", error);
  }

  //update the location to mongoDB
}
