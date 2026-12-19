/**
 * API Client for Kesar Creation Threads Express + MongoDB Backend.
 */

let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(path, {
    headers,
    ...options
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchCategories() {
  const data = await request("/api/categories");
  return data.categories || [];
}

export async function fetchProducts({ category, featured, q } = {}) {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category", category);
  if (featured) params.set("featured", "true");
  if (q && q.trim()) params.set("q", q.trim());

  const query = params.toString();
  const data = await request(`/api/products${query ? `?${query}` : ""}`);
  return data.products || [];
}

export async function fetchProductById(id) {
  const data = await request(`/api/products/${encodeURIComponent(id)}`);
  return data.product;
}

export async function submitOrderRequest({ buyerName, buyerEmail, notes, items }) {
  const data = await request("/api/orders", {
    method: "POST",
    body: JSON.stringify({ buyerName, buyerEmail, notes, items })
  });
  return data.order;
}
