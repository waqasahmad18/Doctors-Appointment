import Admin from "../models/adminModel.js";
import User from "../models/userModel.js";
import Doctor from "../models/doctorModel.js";
import Appointment from "../models/appointmentModel.js";
import Message from "../models/messageModel.js";
import { generateAdminToken } from "../utils/generateToken.js";
import { isDatabaseConnected, isDbConnectionError, databaseErrorResponse } from "../utils/dbError.js";

export const adminLogin = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password",
      });
    }

    const token = generateAdminToken(admin._id.toString());
    res.status(200).json({
      success: true,
      token,
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getDashboardStats = async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const [totalUsers, totalDoctors, totalMessages, appointments] = await Promise.all([
      User.countDocuments(),
      Doctor.countDocuments(),
      Message.countDocuments(),
      Appointment.find({ status: { $ne: "cancelled" } }).populate("doctor", "fee"),
    ]);

    const totalEarnings = appointments.reduce(
      (sum, apt) => sum + (apt.doctor?.fee || 0),
      0
    );

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalDoctors,
        totalMessages,
        totalEarnings,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllUsers = async (_req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllDoctorsAdmin = async (_req, res) => {
  try {
    const doctors = await Doctor.find({}).sort({ name: 1 });
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllAppointmentsAdmin = async (_req, res) => {
  try {
    const appointments = await Appointment.find({})
      .populate("user", "name email phone")
      .populate("doctor", "name speciality fee pic")
      .sort({ dateTime: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    await Appointment.deleteMany({ user: user._id });
    await user.deleteOne();

    res.status(200).json({ success: true, message: "User removed successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const createDoctor = async (req, res) => {
  try {
    const { name, speciality, pic, degree, about, experience, available, fee, icon } =
      req.body;

    if (!name?.trim() || !speciality?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Doctor name and speciality are required",
      });
    }

    const doctor = await Doctor.create({
      name: name.trim(),
      speciality: speciality.trim(),
      pic: pic || "",
      degree: degree || "",
      about: about || "",
      experience: Number(experience) || 0,
      available: available !== false,
      fee: Number(fee) || 0,
      icon: icon || "fa-solid fa-user-doctor",
    });

    res.status(201).json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    const fields = [
      "name",
      "speciality",
      "pic",
      "degree",
      "about",
      "experience",
      "available",
      "fee",
      "icon",
    ];

    fields.forEach((key) => {
      if (req.body[key] !== undefined) {
        if (key === "experience" || key === "fee") {
          doctor[key] = Number(req.body[key]) || 0;
        } else if (key === "available") {
          doctor[key] = Boolean(req.body[key]);
        } else {
          doctor[key] = req.body[key];
        }
      }
    });

    await doctor.save();
    res.status(200).json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    await Appointment.deleteMany({ doctor: doctor._id });
    await doctor.deleteOne();

    res.status(200).json({ success: true, message: "Doctor removed successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["pending", "confirmed", "cancelled"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Use pending, confirmed, or cancelled",
      });
    }

    const appointment = await Appointment.findById(req.params.id)
      .populate("user", "name email")
      .populate("doctor", "name speciality fee pic");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment status updated",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllMessages = async (_req, res) => {
  try {
    const messages = await Message.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const msg = await Message.findById(req.params.id);
    if (!msg) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    await msg.deleteOne();
    res.status(200).json({ success: true, message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
