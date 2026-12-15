import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB, getStorageMode } from "./config/db.js";
import { ensureSeededInMongo } from "./services/storeService.js";
import apiRouter from "./routes/api.js";

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/kesar_threads";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://127.0.0.1:5173";

const app = express();

app.use(
  cors({
    origin: [CLIENT_ORIGIN, "http://localhost:5173"],
    methods: ["GET", "POST", "OPTIONS"]
  })
);
app.use(express.json());

app.use("/api", apiRouter);

app.use((err, _req, res, _next) => {
  console.error("API error:", err);
  res.status(500).json({ error: "Internal server error" });
});

async function startServer() {
  await connectDB(MONGODB_URI);
  await ensureSeededInMongo();

  app.listen(PORT, "127.0.0.1", () => {
    console.log(
      `Kesar Creation Threads API listening on http://127.0.0.1:${PORT} (storage: ${getStorageMode()})`
    );
  });
}

startServer();
