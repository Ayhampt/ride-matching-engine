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
  async setDriverSockets(driverId, socketId) {
    await redis.hset("driver_sockets", driverId.toString(), socketId);
    await redis.set(`socket:${socketId}`, driverId.toString());
  }

  async getDriverSockets(driverId) {
    return await redis.hget("driver_sockets", driverId.toString());
  }

  async deleteDriverSockets(driverId) {
    await redis.hdel("driver_sockets", driverId.toString());
  }
  async deleteBySocketId(socketId) {
    const socketKey = `socket:${socketId}`;
    const driverId = await redis.get(socketKey);

    if (driverId) {
      await redis.hdel("driver_sockets", driverId);
      await redis.del(socketKey);
    }
  }

  async storeNotifiedDrivers(bookingId, driverIds) {
    for (const driverId of driverIds) {
      const addedCount = await redis.sadd(
        `notifiedDrivers:${bookingId}`,
        driverId,
      );
      console.log(
        `Added driver ${driverId} to the set for booking ${bookingId}, result: ${addedCount}`,
      );
    }
  }
  async getNotifiedDrivers(bookingId) {
    const nearbyDrivers = await redis.smembers(
      `notifiedDrivers:${bookingId}`,
    );
    return nearbyDrivers;
  }

  async isDriverNotified(bookingId, driverId) {
    return (
      (await redis.sismember(
        `notifiedDrivers:${bookingId}`,
        driverId.toString(),
      )) === 1
    );
  }
}

export default new locationService();
