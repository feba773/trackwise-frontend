// src/services/api.js
import axios from 'axios';

// Set up the base URL for your backend
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// ... (your existing api.interceptors.request is perfect, leave it) ...
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// --- Authentication Service (No change) ---
export const registerUser = (userData) => {
  return api.post('/auth/register', userData);
};
export const loginUser = (credentials) => {
  return api.post('/auth/login', credentials);
};

// --- Dashboard Service (No change) ---
export const getUserDashboard = () => {
  return api.get('/dashboards/user');
};
export const getCollectorDashboard = () => {
  return api.get('/dashboards/collector');
};

// --- Classification Service (No change) ---
export const classifyWaste = (formData) => {
  return api.post('/classify', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// --- Pickup Service (No change) ---
// (All your 'api.post('/pickups/request')', etc. are called directly
// from the components, which is fine. We'll leave this as is.)


// --- NEW ADMIN SERVICE FUNCTIONS ---
export const getAdminStats = () => {
  return api.get('/admin/stats');
};

export const getAllUsers = () => {
  return api.get('/admin/users');
};

export const getAllPickups = () => {
  // This route is from pickupRoutes.js
  return api.get('/pickups/all'); 
};

export const getAvailableCollectors = () => {
  return api.get('/admin/collectors');
};

export const assignCollectorToPickup = (pickupId, collectorId) => {
  // This route is from pickupRoutes.js
  return api.put(`/pickups/assign/${pickupId}`, { collectorId });
};
// ---------------------------------

export default api;