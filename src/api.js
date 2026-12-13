import axios from 'axios';

// Base URL of product-backend (see .env.example).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

/** Turns an axios error into a readable message using the backend's { success, message } shape. */
export function errorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.request) return 'Cannot reach the API. Is product-backend running?';
  return error.message || 'Something went wrong.';
}

export default api;
