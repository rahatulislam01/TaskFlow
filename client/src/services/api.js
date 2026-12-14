import axios from 'axios';

// Backend base URL from environment variable
// In production, this should be the deployed backend URL
// In development, it points to the local server
const baseURL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance with configuration
export const api = axios.create({
  baseURL,
  withCredentials: true, // Send cookies (JWT HttpOnly cookie) with requests
  timeout: 10000, // 10 second timeout for API requests
});

// Request interceptor to add auth headers if needed
api.interceptors.request.use(
  (config) => {
    // The JWT is sent via HttpOnly cookie, so we don't need to add it to headers
    // CSRF token will be added separately in authService.js
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (!error.response) {
      error.message = 'Network error. Please check your connection.';
    }
    // Handle 401 Unauthorized - could redirect to login
    if (error.response && error.response.status === 401) {
      // Don't auto-logout here - let the auth context handle it
    }
    return Promise.reject(error);
  }
);

export default api;
