/**
 * Unified Service Wrapper
 * Runs completely standalone using local product data + localStorage by default.
 * To connect to the Express/MongoDB backend later, set VITE_USE_BACKEND=true.
 */

import axios from 'axios';
import {
  localProductsApi,
  localCategoriesApi,
  localFiltersApi,
  localOrdersApi,
  localEnquiriesApi,
  localAuthApi,
} from './localProducts';

export const USE_LOCAL_DATA = import.meta.env.VITE_USE_BACKEND !== 'true';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('kk_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

api.interceptors.response.use(
  response => response,
  error => {
    if (!USE_LOCAL_DATA && error.response?.status === 401) {
      localStorage.removeItem('kk_token');
      localStorage.removeItem('kk_user');
      delete api.defaults.headers.common['Authorization'];
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const productsApi = USE_LOCAL_DATA
  ? localProductsApi
  : {
      getAll: (params = {}) => api.get('/products', { params }),
      getById: (id) => api.get(`/products/${id}`),
      getFeatured: (limit = 6) => api.get('/products/featured', { params: { limit } }),
      getCategories: () => api.get('/products/categories'),
      getRelated: (id, limit = 4) => api.get(`/products/${id}`).then(res => ({ data: res.data.relatedProducts?.slice(0, limit) || [] })),
      search: (query, params = {}) => api.get('/products', { params: { search: query, ...params } }),
    };

export const categoriesApi = USE_LOCAL_DATA
  ? localCategoriesApi
  : {
      getAll: () => api.get('/products/categories'),
    };

export const filtersApi = USE_LOCAL_DATA
  ? localFiltersApi
  : {
      getOptions: () => api.get('/products/filters'),
    };

export const ordersApi = USE_LOCAL_DATA
  ? localOrdersApi
  : {
      create: (data) => api.post('/orders', data),
      getMyOrders: () => api.get('/orders/my-orders'),
      getById: (id) => api.get(`/orders/${id}`),
      updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
      downloadInvoice: (id) => api.get(`/orders/download/${id}/invoice`, { responseType: 'blob' }),
    };

export const enquiriesApi = USE_LOCAL_DATA
  ? localEnquiriesApi
  : {
      create: (data) => api.post('/enquiries', data),
      getMyEnquiries: () => api.get('/enquiries/my-enquiries'),
    };

export const authApi = USE_LOCAL_DATA
  ? localAuthApi
  : {
      login: (email, password) => api.post('/auth/login', { email, password }),
      register: (userData) => api.post('/auth/register', userData),
      getMe: () => api.get('/auth/me'),
      updateProfile: (data) => api.put('/auth/profile', data),
      changePassword: (data) => api.put('/auth/password', data),
    };

export default api;
