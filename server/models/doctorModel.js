import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    speciality: { type: String, required: true, trim: true },
    pic: { type: String, default: "" },
    degree: { type: String, default: "" },
    about: { type: String, default: "" },
    experience: { type: Number, default: 0 },
    available: { type: Boolean, default: true },
    fee: { type: Number, default: 0 },
    icon: { type: String, default: "fa-solid fa-user-doctor" },
  },
  { timestamps: true }
);

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
