import app from "./app.js";
import { serverConfig } from "./src/config/index.js";
import connectDB from "./src/config/db.config.js";

connectDB()
  .then(() => {
    app.listen(serverConfig.PORT, () => {
      console.log(`server running on the port ${serverConfig.PORT}`);
    });
  })
  .catch((err) => {
    console.log("error in server connection", err);
  });
