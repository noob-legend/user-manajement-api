import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/userSchema.js";
import env from "dotenv";
env.config();

export const register = async (userData) => {
  const userExist = await User.findOne({ email: userData.email });
  if (userExist) {
    throw new Error("email sudah terpakai");
  }

  const hashing = await bcrypt.hash(userData.sandi, 10);

  const user = await User.create({
    ...userData,
    sandi: hashing,
  });
  return user;
};
export const login = async (email, sandi) => {
  const userExist = await User.findOne({ email });
  if (!userExist) {
    throw new Error("user tidak di temukan ");
  }

  const sandiSama = await bcrypt.compare(sandi, userExist.sandi);
  if (!sandiSama) {
    throw new Error("sandi tidak cocok");
  }

  const token = jwt.sign({ id: userExist._id }, process.env.SECRET_JWT, {
    expiresIn: "1h",
  });
  return token;
};
export const baca = async () => {
  const user = await User.find().select("-sandi");
  return user;
};
export const perbarui = async (id, data) => {
  const perbaruiUser = await User.findByIdAndUpdate(id, data, {
    new: true,
    select: "-sandi",
  });
  return perbaruiUser;
};

export const hapus = async (id) => {
  await User.findByIdAndDelete(id);
  return "data sudah berhasil dihapus";
};
