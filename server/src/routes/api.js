import { Router } from "express";
import { getStorageMode } from "../config/db.js";
import {
  createOrderInquiry,
  findProductById,
  listCategories,
  listOrderInquiries,
  listProducts
} from "../services/storeService.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "kesar-creation-threads-api",
    storageMode: getStorageMode()
  });
});

router.get("/categories", async (_req, res, next) => {
  try {
    const categories = await listCategories();
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

router.get("/products", async (req, res, next) => {
  try {
    const { category, featured, q } = req.query;
    const products = await listProducts({ category, featured, q });
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

router.get("/products/:id", async (req, res, next) => {
  try {
    const product = await findProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    return res.json({ product });
  } catch (err) {
    return next(err);
  }
});

router.get("/orders", async (_req, res, next) => {
  try {
    const orders = await listOrderInquiries();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

router.post("/orders", async (req, res, next) => {
  try {
    const { buyerName, buyerEmail, notes, items } = req.body || {};

    if (!buyerName || !String(buyerName).trim()) {
      return res.status(400).json({ error: "Buyer or boutique name is required." });
    }
    if (!buyerEmail || !String(buyerEmail).includes("@")) {
      return res.status(400).json({ error: "A valid email address is required." });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "At least one cushion item is required." });
    }

    const order = await createOrderInquiry({ buyerName, buyerEmail, notes, items });
    return res.status(201).json({ order });
  } catch (err) {
    return next(err);
  }
});

export default router;
