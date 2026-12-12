import mongoose from "mongoose";
import { dbConfig } from "./index.js";

const connectDB = async () => {
  try {
    await mongoose.connect(dbConfig.MONGO_URI);
    console.log("MongoDB connection is established successfully! 🎉");
  } catch (error) {
    console.log("mongodb connection error");
    process.exit(1);
  }
};

export default connectDB;
