import { redis } from "../config/redis.config.js";

class locationService {
  async addDriverLocation(driverId, latitude, longitude) {
    try {
      await redis.geoadd(
        "drivers_location",
        longitude,
        latitude,
        driverId.toString()
      );
    } catch (error) {
      throw new Error("Failed to add driver location to Redis", {
        cause: error,
      });
    }
  }
}

export default new locationService();
