import locationService from "../../services/location.service.js";

export async function initSocket(io) {
  io.on("connection", (socket) => {
    console.log(`New socket connected: ${socket.id}`);

    socket.on("registerDriver", async ({ driverId }) => {
      if (!driverId) {
        console.error("Driver ID is required for registration");
        return;
      }
      await locationService.setDriverSockets(driverId, socket.id);
      console.log(`Registered driver ${driverId} with socket ${socket.id}`);
    });

    socket.on("disconnect", async () => {
      await locationService.deleteBySocketId(socket.id);
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
}
