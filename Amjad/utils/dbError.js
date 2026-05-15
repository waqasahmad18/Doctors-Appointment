import mongoose from "mongoose";

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

export const isDbConnectionError = (error) => {
  if (!isDatabaseConnected()) return true;
  const name = error?.name || "";
  const msg = error?.message || "";
  return (
    name === "MongoServerSelectionError" ||
    name === "MongoNetworkError" ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("not connected")
  );
};

export const databaseErrorResponse = (res) => {
  return res.status(503).json({
    success: false,
    message:
      "MongoDB is not running. Start MongoDB on your PC, or add MongoDB Atlas URI in .env file.",
  });
};
