import axios from 'axios';

// If VITE_API_BASE is unset we rely on Vite's dev proxy (/api -> localhost:5000).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 15000,
});

// Attach JWT on every request if we have one cached.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('stylehub_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalise errors so pages can show `err.message` directly.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || 'Request failed';
    return Promise.reject(new Error(message));
  }
);

export default api;
