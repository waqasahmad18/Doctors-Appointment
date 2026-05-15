import Doctor from "../models/doctorModel.js";
import { isDatabaseConnected, isDbConnectionError, databaseErrorResponse } from "../utils/dbError.js";

const formatDoctor = (doc) => ({
  _id: doc._id,
  name: doc.name,
  speciality: doc.speciality,
  pic: doc.pic,
  degree: doc.degree,
  about: doc.about,
  experience: doc.experience,
  available: doc.available,
  fee: doc.fee,
  icon: doc.icon,
});

export const getDoctors = async (_req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const doctors = await Doctor.find({}).sort({ name: 1 });
    res.status(200).json({
      success: true,
      doctors: doctors.map(formatDoctor),
    });
  } catch (error) {
    console.error("Get doctors error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    res.status(200).json({
      success: true,
      doctor: formatDoctor(doctor),
    });
  } catch (error) {
    console.error("Get doctor error:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid doctor id" });
    }
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};
