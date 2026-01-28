import connectDB from "../config/db.js";
import mongoose from "mongoose";

describe("test koneeksinya", () => {
  beforeAll(async () => {
    await connectDB();
  });
  afterAll(async () => {
    await mongoose.connection.close();
  });
  test("terkoneksi atau tidak", () => {
    expect(mongoose.connection.readyState).toBe(1);
  });
});
