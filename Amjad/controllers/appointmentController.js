import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";
import {
  isDatabaseConnected,
  isDbConnectionError,
  databaseErrorResponse,
} from "../utils/dbError.js";

export const bookAppointment = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const { doctorId, dateTime } = req.body;

    if (!doctorId || !dateTime) {
      return res.status(400).json({
        success: false,
        message: "Doctor and date/time are required",
      });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    if (!doctor.available) {
      return res.status(400).json({
        success: false,
        message: "Doctor is not available for booking",
      });
    }

    const slot = new Date(dateTime);
    if (Number.isNaN(slot.getTime()) || slot < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid future date and time",
      });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      doctor: doctor._id,
      dateTime: slot,
      status: "pending",
    });

    const populated = await Appointment.findById(appointment._id).populate(
      "doctor",
      "name speciality pic fee"
    );

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment: formatAppointment(populated),
    });
  } catch (error) {
    console.error("Book appointment error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const appointments = await Appointment.find({ user: req.user._id })
      .populate("doctor", "name speciality pic fee available")
      .sort({ dateTime: 1 });

    res.status(200).json({
      success: true,
      appointments: appointments.map(formatAppointment),
    });
  } catch (error) {
    console.error("Get appointments error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    const populated = await Appointment.findById(appointment._id).populate(
      "doctor",
      "name speciality pic fee"
    );

    res.status(200).json({
      success: true,
      message: "Appointment cancelled",
      appointment: formatAppointment(populated),
    });
  } catch (error) {
    console.error("Cancel appointment error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const formatAppointment = (apt) => ({
  _id: apt._id,
  dateTime: apt.dateTime,
  status: apt.status,
  doctor: apt.doctor
    ? {
        _id: apt.doctor._id,
        name: apt.doctor.name,
        speciality: apt.doctor.speciality,
        pic: apt.doctor.pic,
        fee: apt.doctor.fee,
        available: apt.doctor.available,
      }
    : null,
});
