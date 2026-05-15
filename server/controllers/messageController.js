import Message from "../models/messageModel.js";
import { isDatabaseConnected, isDbConnectionError, databaseErrorResponse } from "../utils/dbError.js";

export const createMessage = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return databaseErrorResponse(res);
    }

    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const message = String(req.body.message || "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required",
      });
    }

    const saved = await Message.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: saved,
    });
  } catch (error) {
    console.error("Create message error:", error);
    if (isDbConnectionError(error)) {
      return databaseErrorResponse(res);
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
};
