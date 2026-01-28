import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    sandi: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "user",
  },
);

const model = mongoose.model("user", userSchema);
export default model;
