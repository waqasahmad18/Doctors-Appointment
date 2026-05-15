import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Doctor from "../models/doctorModel.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const seedDoctors = async () => {
  const count = await Doctor.countDocuments();
  if (count > 0) {
    console.log(`Doctors already seeded (${count} in database)`);
    return;
  }

  const filePath = path.join(__dirname, "..", "data", "doctorsSeed.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const doctors = JSON.parse(raw);

  await Doctor.insertMany(doctors);
  console.log(`Seeded ${doctors.length} doctors into database`);
};

export default seedDoctors;
