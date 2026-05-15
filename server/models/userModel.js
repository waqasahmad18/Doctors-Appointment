import mongoose from "mongoose";
import { verifyPassword } from "../utils/password.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },
    phone: { type: String, default: "" },
    gender: { type: String, enum: ["male", "female", "other", ""], default: "" },
    dob: { type: String, default: "" },
    address: { type: String, default: "" },
    pic: { type: String, default: "" },
  },
  { timestamps: true }
);

userSchema.methods.matchPassword = async function (plainPassword) {
  return verifyPassword(plainPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
