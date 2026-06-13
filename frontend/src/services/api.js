/**
 * API Service
 * Centralized API calls and data management
 */
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5005/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to inject Authorization header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('adminToken');
      if (!window.location.pathname.includes('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

// Services API
export const servicesApi = {
  getAll: () => api.get('/services'),
  getById: (id) => api.get(`/services/${id}`),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
};

// Portfolio API
export const portfolioApi = {
  getAll: (category) => api.get('/portfolio', { params: { category } }),
  getById: (id) => api.get(`/portfolio/${id}`),
  create: (data) => api.post('/portfolio', data),
  update: (id, data) => api.put(`/portfolio/${id}`, data),
  delete: (id) => api.delete(`/portfolio/${id}`),
};

// Testimonials API
export const testimonialsApi = {
  getAll: () => api.get('/testimonials'),
  getById: (id) => api.get(`/testimonials/${id}`),
  create: (data) => api.post('/testimonials', data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  delete: (id) => api.delete(`/testimonials/${id}`),
};

// Blog API
export const blogApi = {
  getAll: (published) => api.get('/blog', { params: { published } }),
  getBySlug: (slug) => api.get(`/blog/slug/${slug}`),
  getById: (id) => api.get(`/blog/${id}`),
  create: (data) => api.post('/blog', data),
  update: (id, data) => api.put(`/blog/${id}`, data),
  delete: (id) => api.delete(`/blog/${id}`),
};

// Contact API
export const contactApi = {
  submit: (data) => api.post('/contact', data),
  getAll: () => api.get('/contact'),
  getById: (id) => api.get(`/contact/${id}`),
  markAsRead: (id) => api.patch(`/contact/${id}/read`),
  delete: (id) => api.delete(`/contact/${id}`),
};

// Settings API
export const settingsApi = {
  get: (key) => api.get(`/settings/${encodeURIComponent(key)}`),
  update: (key, value) => api.put(`/settings/${encodeURIComponent(key)}`, { value }),
};

// Skills API
export const skillsApi = {
  getAll: () => api.get('/skills'),
  getById: (id) => api.get(`/skills/${id}`),
  create: (data) => api.post('/skills', data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  delete: (id) => api.delete(`/skills/${id}`),
};

// Courses API
export const coursesApi = {
  getAll: () => api.get('/courses'),
  getById: (id) => api.get(`/courses/${id}`),
  create: (data) => api.post('/courses', data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  delete: (id) => api.delete(`/courses/${id}`),
};

// Live Classes API
export const liveClassesApi = {
  getAll: () => api.get('/live-classes'),
  getById: (id) => api.get(`/live-classes/${id}`),
  create: (data) => api.post('/live-classes', data),
  update: (id, data) => api.put(`/live-classes/${id}`, data),
  delete: (id) => api.delete(`/live-classes/${id}`),
};

// Project Categories API
export const projectCategoriesApi = {
  getAll: () => api.get('/project-categories'),
  getById: (id) => api.get(`/project-categories/${id}`),
  create: (data) => api.post('/project-categories', data),
  update: (id, data) => api.put(`/project-categories/${id}`, data),
  delete: (id) => api.delete(`/project-categories/${id}`),
};

// Benefits API
export const benefitsApi = {
  getAll: () => api.get('/benefits'),
  getById: (id) => api.get(`/benefits/${id}`),
  create: (data) => api.post('/benefits', data),
  update: (id, data) => api.put(`/benefits/${id}`, data),
  delete: (id) => api.delete(`/benefits/${id}`),
};

// Health check
export const healthApi = {
  check: () => api.get('/health'),
};

export default api;
