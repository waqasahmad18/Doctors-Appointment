import mongoose from "mongoose";
import { verifyPassword, hashPassword } from "../utils/password.js";

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, select: false },
  },
  { timestamps: true }
);

adminSchema.methods.matchPassword = async function (plainPassword) {
  return verifyPassword(plainPassword, this.password);
};

adminSchema.statics.hashAndCreate = async function (data) {
  return this.create({
    ...data,
    password: await hashPassword(data.password),
  });
};

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;
