import mongoose from "mongoose";
import env from "dotenv";
env.config();

const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      throw new Error("MONGO_URI TIDAK DITEMUKAN DIENVIRONMENT VARIABEL");
    }
    await mongoose.connect(MONGO_URI);
    console.log("berhasil terkoneksi");
  } catch (error) {
    console.error("Mongodb connection erro : ", error.message);
    process.exit(1);
  }
};

export default connectDB;
