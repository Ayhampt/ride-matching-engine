import { redis } from "../config/redis.config.js";

const DRIVER_LOCATIONS_KEY = "drivers_location";

class locationService {
  async addDriverLocation(driverId, latitude, longitude) {
    try {
      await redis.geoadd(
        DRIVER_LOCATIONS_KEY,
        longitude,
        latitude,
        driverId.toString(),
      );
    } catch (error) {
      throw new Error("Failed to add driver location to Redis", {
        cause: error,
      });
    }
  }
  async findNearbyDriversLocation(longitude, latitude, radiusKm) {
    return redis.georadius(
      DRIVER_LOCATIONS_KEY,
      longitude,
      latitude,
      radiusKm,
      "km",
      "WITHCOORD",
    );
  }
}

export default new locationService();
