import Category from "../models/Category.js";
import Product from "../models/Product.js";
import OrderInquiry from "../models/OrderInquiry.js";
import { getStorageMode } from "../config/db.js";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "../data/seedData.js";

const memoryOrders = [];

export async function ensureSeededInMongo() {
  if (getStorageMode() !== "mongodb") return;

  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    await Category.insertMany(SEED_CATEGORIES);
    console.log(`Seeded ${SEED_CATEGORIES.length} categories into MongoDB.`);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(SEED_PRODUCTS);
    console.log(`Seeded ${SEED_PRODUCTS.length} products into MongoDB.`);
  }
}

export async function listCategories() {
  let categories;
  let products;

  if (getStorageMode() === "mongodb") {
    categories = await Category.find().sort({ displayOrder: 1 }).lean();
    products = await Product.find({}, "id name image category categorySlug designNumber")
      .sort({ designNumber: 1 })
      .lean();
  } else {
    categories = [...SEED_CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder);
    products = SEED_PRODUCTS;
  }

  return categories.map((cat) => {
    const matching = products.filter(
      (p) => p.categorySlug === cat.slug || p.category === cat.name
    );
    return {
      ...cat,
      productCount: matching.length,
      previewProducts: matching.slice(0, 3).map((p) => ({
        id: p.id,
        name: p.name,
        image: p.image,
        designNumber: p.designNumber
      }))
    };
  });
}

export async function listProducts({ category, featured, q } = {}) {
  let items;

  if (getStorageMode() === "mongodb") {
    const filter = {};
    if (category && category !== "All") {
      filter.$or = [{ category }, { categorySlug: category }];
    }
    if (featured === "true") {
      filter.featured = true;
    }
    items = await Product.find(filter).sort({ designNumber: 1 }).lean();
  } else {
    items = SEED_PRODUCTS.filter((p) => {
      if (category && category !== "All") {
        const matchCat = p.category === category || p.categorySlug === category;
        if (!matchCat) return false;
      }
      if (featured === "true" && !p.featured) return false;
      return true;
    });
  }

  if (q && q.trim()) {
    const term = q.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.shortDesc.toLowerCase().includes(term) ||
        p.colorway.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.designNumber.includes(term)
    );
  }

  return items;
}

export async function findProductById(id) {
  if (getStorageMode() === "mongodb") {
    return Product.findOne({ id }).lean();
  }
  return SEED_PRODUCTS.find((p) => p.id === id) || null;
}

export async function createOrderInquiry({ buyerName, buyerEmail, notes, items }) {
  const cleanItems = items.map((item) => ({
    productId: String(item.productId || item.id || ""),
    name: String(item.name || ""),
    designNumber: String(item.designNumber || ""),
    sizeLabel: String(item.sizeLabel || ""),
    price: Number(item.price),
    qty: Number(item.qty)
  }));

  const subtotal = cleanItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const orderRef = `KKT-${Math.floor(10000 + Math.random() * 90000)}`;

  const payload = {
    orderRef,
    buyerName: buyerName.trim(),
    buyerEmail: buyerEmail.trim(),
    notes: (notes || "").trim(),
    items: cleanItems,
    subtotal
  };

  if (getStorageMode() === "mongodb") {
    const doc = await OrderInquiry.create(payload);
    return {
      orderRef: doc.orderRef,
      subtotal: doc.subtotal,
      createdAt: doc.createdAt,
      storage: "mongodb"
    };
  }

  const record = { ...payload, createdAt: new Date().toISOString() };
  memoryOrders.unshift(record);
  return {
    orderRef: record.orderRef,
    subtotal: record.subtotal,
    createdAt: record.createdAt,
    storage: "memory-fallback"
  };
}

export async function listOrderInquiries() {
  if (getStorageMode() === "mongodb") {
    return OrderInquiry.find().sort({ createdAt: -1 }).limit(20).lean();
  }
  return memoryOrders.slice(0, 20);
}
