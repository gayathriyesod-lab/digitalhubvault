import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const api = axios.create({ baseURL: API });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const publicApi = {
  getPage: (slug) => api.get(`/pages/${slug}`).then(r => r.data),
  listPages: () => api.get('/pages').then(r => r.data),
  submitContact: (data) => api.post('/contact', data).then(r => r.data),
  createPurchase: (data) => api.post('/purchases', data).then(r => r.data),
};

export const adminApi = {
  login: (username, password) => api.post('/admin/login', { username, password }).then(r => r.data),
  me: () => api.get('/admin/me').then(r => r.data),
  updatePage: (slug, data) => api.put(`/admin/pages/${slug}`, data).then(r => r.data),
  listContacts: () => api.get('/admin/contacts').then(r => r.data),
  updateContactStatus: (id, status) => api.patch(`/admin/contacts/${id}?status=${status}`).then(r => r.data),
  deleteContact: (id) => api.delete(`/admin/contacts/${id}`).then(r => r.data),
  listPurchases: () => api.get('/admin/purchases').then(r => r.data),
  stats: () => api.get('/admin/stats').then(r => r.data),
};

export default api;
