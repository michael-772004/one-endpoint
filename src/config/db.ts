import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  const mongodb_url = process.env.MONGODB_URL;
  if (!mongodb_url) {
    console.log("mongodb url not given");
    process.exit(1);
  }
  try {
    await mongoose.connect(mongodb_url);
    console.log("mongodb is connected");
  } catch (error) {
    console.log("error in mongodb connection part");
    process.exit(1);
  }
};
