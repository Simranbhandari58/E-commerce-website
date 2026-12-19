/**
 * Local Services Layer - Mimics the Express/MongoDB REST API interface
 * backed by local product data and localStorage persistence.
 * Set VITE_USE_BACKEND=true in .env to switch back to live API calls via services/api.js.
 */

import {
  PRODUCTS,
  CATEGORIES,
  BRAND_INFO,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  getProductById,
  getProductsByCategory,
  getFeaturedProducts,
  getNewProducts,
  getOnSaleProducts,
  getCategoryBySlug,
  searchProducts,
  filterProducts,
  getAllCrafts,
  getAllColors,
  getAllSizes,
  getPriceRange,
} from '../data/products';

const SIMULATED_DELAY = 120;
const ORDERS_STORAGE_KEY = 'kk_orders';
const ENQUIRIES_STORAGE_KEY = 'kk_enquiries';
const USERS_STORAGE_KEY = 'kk_local_users';

const delay = (ms = SIMULATED_DELAY) => new Promise(resolve => setTimeout(resolve, ms));

const readStorage = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
};

const createResponse = (data, meta = {}) => ({
  data,
  meta: {
    timestamp: new Date().toISOString(),
    source: 'local',
    ...meta,
  },
});

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.response = { status, data: { message } };
  throw error;
};

// Products API
export const localProductsApi = {
  getAll: async (params = {}) => {
    await delay();

    const {
      page = 1,
      limit = 12,
      category,
      search,
      minPrice,
      maxPrice,
      sizes,
      colors,
      crafts,
      inStock,
      featured,
      onSale,
      wishlistIds,
      sortBy = 'default',
    } = params;

    const filtered = filterProducts({
      category,
      search,
      minPrice,
      maxPrice,
      sizes: Array.isArray(sizes) ? sizes : (sizes ? String(sizes).split(',') : undefined),
      colors: Array.isArray(colors) ? colors : (colors ? String(colors).split(',') : undefined),
      crafts: Array.isArray(crafts) ? crafts : (crafts ? String(crafts).split(',') : undefined),
      inStock,
      featured,
      onSale,
      wishlistIds,
      sortBy,
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    const paginatedProducts = filtered.slice(start, start + limit);

    return createResponse(paginatedProducts, {
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
      filters: params,
    });
  },

  getById: async (id) => {
    await delay(80);
    const product = getProductById(id);
    if (!product) {
      createError('Product not found', 404);
    }
    return createResponse(product);
  },

  getFeatured: async (limit = 6) => {
    await delay(80);
    return createResponse(getFeaturedProducts().slice(0, limit));
  },

  getNew: async (limit = 8) => {
    await delay(80);
    return createResponse(getNewProducts().slice(0, limit));
  },

  getOnSale: async (limit = 8) => {
    await delay(80);
    return createResponse(getOnSaleProducts().slice(0, limit));
  },

  getRelated: async (productId, limit = 4) => {
    await delay(60);
    const product = getProductById(productId);
    if (!product) {
      createError('Product not found', 404);
    }
    const sameCategory = getProductsByCategory(product.category).filter(p => p.id !== productId);
    if (sameCategory.length >= limit) {
      return createResponse(sameCategory.slice(0, limit));
    }
    const others = PRODUCTS.filter(p => p.id !== productId && p.category !== product.category);
    return createResponse([...sameCategory, ...others].slice(0, limit));
  },
};

// Categories API
export const localCategoriesApi = {
  getAll: async () => {
    await delay(60);
    const withCounts = CATEGORIES.map(cat => ({
      ...cat,
      productCount: PRODUCTS.filter(p => p.category === cat.slug).length,
    }));
    return createResponse(withCounts);
  },

  getBySlug: async (slug) => {
    await delay(60);
    const category = getCategoryBySlug(slug);
    if (!category) {
      createError('Category not found', 404);
    }
    return createResponse({
      ...category,
      productCount: PRODUCTS.filter(p => p.category === slug).length,
    });
  },

  getWithProducts: async (slug, limit = 8) => {
    await delay(80);
    const category = getCategoryBySlug(slug);
    if (!category) {
      createError('Category not found', 404);
    }
    const products = getProductsByCategory(slug).slice(0, limit);
    return createResponse({ ...category, products });
  },
};

// Brand Info API
export const localBrandApi = {
  getInfo: async () => {
    await delay(40);
    return createResponse(BRAND_INFO);
  },
};

// Filter Options API
export const localFiltersApi = {
  getOptions: async () => {
    await delay(60);
    return createResponse({
      crafts: getAllCrafts(),
      colors: getAllColors(),
      sizes: getAllSizes(),
      priceRange: getPriceRange(),
      categories: CATEGORIES.map(c => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        productCount: PRODUCTS.filter(p => p.category === c.slug).length,
      })),
    });
  },
};

// Search API
export const localSearchApi = {
  search: async (query, limit = 6) => {
    await delay(60);
    if (!query || query.trim().length < 2) {
      return createResponse([]);
    }
    return createResponse(searchProducts(query).slice(0, limit), { query });
  },

  suggestions: async (query, limit = 5) => {
    await delay(50);
    if (!query || query.trim().length < 2) {
      return createResponse([]);
    }
    const results = searchProducts(query);
    const suggestions = [
      ...new Set(
        results.flatMap(p => [p.name, ...p.craft, p.colorway])
      ),
    ]
      .filter(s => s.toLowerCase().includes(query.toLowerCase()))
      .slice(0, limit);
    return createResponse(suggestions);
  },
};

// Orders API (localStorage)
export const localOrdersApi = {
  create: async (orderPayload) => {
    await delay(250);
    const orders = readStorage(ORDERS_STORAGE_KEY, []);
    const subtotal = (orderPayload.items || []).reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
      0
    );
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;
    const id = `ord-${Date.now()}`;
    const orderNumber = `KKT-${new Date().getFullYear()}-${String(1000 + orders.length + 1).slice(-4)}`;

    const order = {
      _id: id,
      id,
      orderNumber,
      status: 'Confirmed (Demo Order)',
      createdAt: new Date().toISOString(),
      subtotal,
      shipping,
      total,
      paymentMethod: orderPayload.paymentMethod || 'bank_transfer',
      notes: orderPayload.notes || '',
      customer: orderPayload.customer || {},
      shippingAddress: {
        ...(orderPayload.shippingAddress || {}),
        email: orderPayload.customer?.email || orderPayload.shippingAddress?.email || '',
        phone: orderPayload.customer?.phone || orderPayload.shippingAddress?.phone || '',
      },
      billingAddress: orderPayload.billingAddress || null,
      items: (orderPayload.items || []).map(item => ({
        ...item,
        image: item.image || getProductById(item.product || item.productId)?.image || '',
      })),
    };

    orders.unshift(order);
    writeStorage(ORDERS_STORAGE_KEY, orders);
    return createResponse({ order });
  },

  getMyOrders: async () => {
    await delay(80);
    return createResponse({ orders: readStorage(ORDERS_STORAGE_KEY, []) });
  },

  getById: async (id) => {
    await delay(80);
    const orders = readStorage(ORDERS_STORAGE_KEY, []);
    const order = orders.find(o => o._id === id || o.id === id);
    if (!order) {
      createError('Order not found', 404);
    }
    return createResponse({ order });
  },
};

// Enquiries API (localStorage)
export const localEnquiriesApi = {
  create: async (enquiryData) => {
    await delay(200);
    const enquiries = readStorage(ENQUIRIES_STORAGE_KEY, []);
    const enquiry = {
      id: `enq-${Date.now()}`,
      ...enquiryData,
      createdAt: new Date().toISOString(),
    };
    enquiries.unshift(enquiry);
    writeStorage(ENQUIRIES_STORAGE_KEY, enquiries);
    return createResponse({ enquiry });
  },

  getMyEnquiries: async () => {
    await delay(80);
    return createResponse({ enquiries: readStorage(ENQUIRIES_STORAGE_KEY, []) });
  },
};

// Auth API (localStorage demo accounts — zero network calls)
export const localAuthApi = {
  login: async (email, password) => {
    await delay(180);
    if (!email || !password) {
      createError('Please enter your email and password', 400);
    }
    const users = readStorage(USERS_STORAGE_KEY, []);
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing && existing.password !== password) {
      createError('Incorrect password for this demo account', 401);
    }
    const user = existing
      ? { id: existing.id, name: existing.name, firstName: existing.firstName, lastName: existing.lastName, email: existing.email, role: existing.role, boutiqueName: existing.boutiqueName || '' }
      : {
          id: `user-${Date.now()}`,
          name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
          firstName: email.split('@')[0].split(/[._-]/)[0],
          lastName: '',
          email,
          role: 'wholesale',
          boutiqueName: '',
        };
    return createResponse({ token: `local-demo-token-${Date.now()}`, user });
  },

  register: async (userData) => {
    await delay(180);
    const users = readStorage(USERS_STORAGE_KEY, []);
    const normalizedEmail = (userData.email || '').toLowerCase();
    if (!normalizedEmail || !userData.password) {
      createError('Email and password are required', 400);
    }
    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
      createError('An account with this email already exists', 409);
    }
    const fullName = userData.name || `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || normalizedEmail.split('@')[0];
    const newUserRecord = {
      id: `user-${Date.now()}`,
      name: fullName,
      firstName: userData.firstName || fullName.split(' ')[0] || '',
      lastName: userData.lastName || fullName.split(' ').slice(1).join(' ') || '',
      email: normalizedEmail,
      password: userData.password,
      role: 'wholesale',
      boutiqueName: userData.boutiqueName || '',
      createdAt: new Date().toISOString(),
    };
    users.push(newUserRecord);
    writeStorage(USERS_STORAGE_KEY, users);
    const { password: _removed, ...publicUser } = newUserRecord;
    return createResponse({ token: `local-demo-token-${Date.now()}`, user: publicUser });
  },

  getMe: async () => {
    await delay(40);
    const raw = localStorage.getItem('kk_user');
    if (!raw) createError('Not authenticated', 401);
    return createResponse({ user: JSON.parse(raw) });
  },
};

export const localApi = {
  products: localProductsApi,
  categories: localCategoriesApi,
  brand: localBrandApi,
  filters: localFiltersApi,
  search: localSearchApi,
  orders: localOrdersApi,
  enquiries: localEnquiriesApi,
  auth: localAuthApi,
};

export default localApi;
