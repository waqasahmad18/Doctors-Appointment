import mongoose from "mongoose";

let memoryServer = null;

const connectWithUri = async (uri) => {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
  });
  console.log("MongoDB connected:", mongoose.connection.host);
};

const connectMemoryDB = async () => {
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri("doc-appointment");
  await connectWithUri(uri);
  console.log(
    "⚠ Using in-memory MongoDB (data resets when server stops).",
    "\n  For permanent data: start MongoDB service or use MongoDB Atlas in .env"
  );
};

const connectDB = async () => {
  const useMemory = process.env.USE_MEMORY_DB === "true";
  const uri = process.env.MONGODB_URI;

  if (useMemory) {
    await connectMemoryDB();
    return;
  }

  if (!uri) {
    throw new Error("MONGODB_URI is not defined in .env");
  }

  try {
    await connectWithUri(uri);
  } catch (error) {
    const isRefused =
      error.message?.includes("ECONNREFUSED") ||
      error.name === "MongoServerSelectionError";

    if (isRefused && process.env.FALLBACK_MEMORY_DB !== "false") {
      console.warn(
        "Local MongoDB not available at",
        uri,
        "— switching to in-memory database..."
      );
      await connectMemoryDB();
      return;
    }

    throw new Error(
      `Cannot connect to MongoDB (${error.message}).\n` +
        "Fix: (1) Start MongoDB service: net start MongoDB (Admin)\n" +
        "     (2) Or set USE_MEMORY_DB=true in .env\n" +
        "     (3) Or use MongoDB Atlas URI in MONGODB_URI"
    );
  }
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

export default connectDB;
