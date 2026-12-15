import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "./data/seedData.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/kesar_threads";

async function runSeed() {
  const connected = await connectDB(MONGODB_URI);
  if (!connected) {
    console.error("Could not connect to MongoDB to run seed.");
    process.exit(1);
  }

  await Category.deleteMany({});
  await Product.deleteMany({});
  await Category.insertMany(SEED_CATEGORIES);
  await Product.insertMany(SEED_PRODUCTS);

  console.log(
    `Seed complete: ${SEED_CATEGORIES.length} categories, ${SEED_PRODUCTS.length} products.`
  );
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
