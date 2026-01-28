import mongoose from "mongoose";
import env from "dotenv";
import router from "./routers/userrouter.js";
import express from "express";
import connectDB from "./config/db.js";

env.config();
const app = express();
app.use(express.json());
connectDB();

app.use("/api/user", router);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("server ini berjalan di port : ", PORT);
});
