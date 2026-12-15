import { updateLocationService } from "../services/driver.service.js";

export async function updateLocationHandler(req, res) {
  try {
    const { latitude, longitude } = req.body;
    if (typeof latitude != "number" || typeof longitude != "number") {
      throw new Error("Latitude and longitude must be numbers");
    }
    const driverId = req.user.id;

    // Update the driver's location in the database
    await updateLocationService(driverId, latitude, longitude);

    res.status(200).json({ message: "Location updated successfully" });
  } catch (error) {
    console.error("Error updating location:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
