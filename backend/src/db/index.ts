import mongoose from "mongoose";
import { MONGODB_CONNECTION_STRING } from "src/config";

const connectMongo = async () => {
  try {
    mongoose.connect(MONGODB_CONNECTION_STRING);
    console.log("Connted to MongoDB!");
  } catch (error) {
    console.log("Failed to connect to MongoDB on URL: ", MONGODB_CONNECTION_STRING);
    process.exit(1);
  }
};

export default connectMongo;
