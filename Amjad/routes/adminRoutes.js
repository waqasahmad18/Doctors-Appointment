import express from "express";
import {
  adminLogin,
  getDashboardStats,
  getAllUsers,
  getAllDoctorsAdmin,
  getAllAppointmentsAdmin,
  deleteUser,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  updateAppointmentStatus,
  getAllMessages,
  deleteMessage,
} from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/dashboard", protectAdmin, getDashboardStats);
router.get("/users", protectAdmin, getAllUsers);
router.delete("/users/:id", protectAdmin, deleteUser);
router.get("/doctors", protectAdmin, getAllDoctorsAdmin);
router.post("/doctors", protectAdmin, createDoctor);
router.put("/doctors/:id", protectAdmin, updateDoctor);
router.delete("/doctors/:id", protectAdmin, deleteDoctor);
router.get("/appointments", protectAdmin, getAllAppointmentsAdmin);
router.put("/appointments/:id/status", protectAdmin, updateAppointmentStatus);
router.get("/messages", protectAdmin, getAllMessages);
router.delete("/messages/:id", protectAdmin, deleteMessage);

export default router;
