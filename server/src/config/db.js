import mongoose from "mongoose";

let isMongoConnected = false;

/**
 * Connect to MongoDB via Mongoose.
 * If MongoDB is not running locally yet, logs a clear message and lets the API
 * continue serving with an in-memory fallback store so local previews never crash.
 */
export async function connectDB(uri) {
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500
    });
    isMongoConnected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
    return true;
  } catch (err) {
    isMongoConnected = false;
    console.warn(
      `MongoDB unavailable (${err.message}). Running with in-memory fallback store until MongoDB is started.`
    );
    return false;
  }
}

export function getStorageMode() {
  return isMongoConnected && mongoose.connection.readyState === 1
    ? "mongodb"
    : "memory-fallback";
}
