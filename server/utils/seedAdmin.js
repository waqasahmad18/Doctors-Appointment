import Admin from "../models/adminModel.js";
import { hashPassword } from "../utils/password.js";

const ADMIN_EMAIL = "admin@123";
const ADMIN_PASSWORD = "amjad";
const LEGACY_EMAIL = "admin@admin.com";

const seedAdmin = async () => {
  const hashed = await hashPassword(ADMIN_PASSWORD);

  let admin =
    (await Admin.findOne({ email: ADMIN_EMAIL }).select("+password")) ||
    (await Admin.findOne({ email: LEGACY_EMAIL }).select("+password"));

  if (admin) {
    admin.name = "Admin";
    admin.email = ADMIN_EMAIL;
    admin.password = hashed;
    await admin.save();
    console.log(`Admin updated: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  } else {
    await Admin.create({
      name: "Admin",
      email: ADMIN_EMAIL,
      password: hashed,
    });
    console.log(`Default admin created: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  }

  if (LEGACY_EMAIL !== ADMIN_EMAIL) {
    await Admin.deleteMany({ email: LEGACY_EMAIL });
  }
};

export default seedAdmin;
