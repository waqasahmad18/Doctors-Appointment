import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";
import { hashPassword } from "../utils/password.js";
import {
  isDatabaseConnected,
  isDbConnectionError,
  databaseErrorResponse,
} from "../utils/dbError.js";

const sendUserResponse = (res, user, token, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      gender: user.gender,
      dob: user.dob,
      address: user.address,
      pic: user.pic,
    },
  });
};

export const registerUser = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const plainPassword = String(req.body.password || "");

    if (!name || !email || !plainPassword) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (plainPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await hashPassword(plainPassword);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(user._id.toString());
    sendUserResponse(res, user, token, 201);
  } catch (error) {
    console.error("Register error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const email = String(req.body.email || "").trim().toLowerCase();
    const plainPassword = String(req.body.password || "");

    if (!email || !plainPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No account found with this email. Please register first.",
      });
    }

    if (!user.password) {
      return res.status(500).json({
        success: false,
        message: "Account data error. Please register again.",
      });
    }

    const passwordMatch = await user.matchPassword(plainPassword);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password. Please try again.",
      });
    }

    const token = generateToken(user._id.toString());
    user.password = undefined;
    sendUserResponse(res, user, token);
  } catch (error) {
    console.error("Login error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getUserProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      gender: req.user.gender,
      dob: req.user.dob,
      address: req.user.address,
      pic: req.user.pic,
    },
  });
};

export const resetPassword = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const currentPassword = String(req.body.currentPassword || "");
    const newPassword = String(req.body.newPassword || "");

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters",
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from current password",
      });
    }

    const user = await User.findById(req.user._id).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = await hashPassword(newPassword);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const { name, phone, gender, dob, address, pic } = req.body;

    if (name !== undefined) user.name = name.trim();
    if (phone !== undefined) user.phone = phone;
    if (gender !== undefined) user.gender = gender;
    if (dob !== undefined) user.dob = dob;
    if (address !== undefined) user.address = address;
    if (pic !== undefined) user.pic = pic;

    const updated = await user.save();

    res.status(200).json({
      success: true,
      user: {
        _id: updated._id,
        name: updated.name,
        email: updated.email,
        phone: updated.phone,
        gender: updated.gender,
        dob: updated.dob,
        address: updated.address,
        pic: updated.pic,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
