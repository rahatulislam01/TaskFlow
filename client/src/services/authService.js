import api from './api';

// CSRF token management
// The backend uses double-submit cookie pattern with csrf-csrf v4
// Steps:
// 1. GET /api/auth/csrf-token → receives csrfToken in response body + XSRF-TOKEN cookie
// 2. Frontend stores the token (from response or from XSRF-TOKEN cookie)
// 3. On POST requests, include token in X-CSRF-TOKEN header
// 3. Backend verifies header token matches cookie token (HMAC-signed)

// Initial CSRF token - will be fetched on app startup
let csrfToken = null;
let csrfRequest = null;

/**
 * Get CSRF token from backend
 * Fetches fresh token and updates the local token state
 */
export const getCsrfToken = async () => {
  if (!csrfRequest) {
    csrfRequest = api.get('/auth/csrf-token')
      .then((response) => {
        csrfToken = response.data.csrfToken;
        return csrfToken;
      })
      .finally(() => { csrfRequest = null; });
  }
  return csrfRequest;
};

/**
 * Set CSRF token for subsequent requests
 * Includes the token in the X-CSRF-TOKEN header
 */
export const setCsrfToken = (token) => {
  csrfToken = token;
};

export const getStoredCsrfToken = () => csrfToken;

export const requestWithCsrf = async (request) => {
  if (!csrfToken) await getCsrfToken();
  try {
    return await request(csrfToken);
  } catch (error) {
    if (error.response?.status !== 403) throw error;
    await getCsrfToken();
    return request(csrfToken);
  }
};

/**
 * Register a new user
 * - Validates data via backend
 * - Handles CSRF token requirement
 * - Returns user on success
 */
export const registerUser = async (data) => {
  const response = await requestWithCsrf((token) => api.post('/auth/register', data, {
    headers: { 'X-CSRF-TOKEN': token },
  }));

  // After successful registration, login automatically or get current user
  // For now, just return the registration response
  return response.data;
};

/**
 * Login an existing user
 * - Validates credentials
 * - Sets JWT HttpOnly cookie on success
 * - Returns user profile
 */
export const loginUser = async (data) => {
  const response = await requestWithCsrf((token) => api.post('/auth/login', data, {
    headers: { 'X-CSRF-TOKEN': token },
  }));

  // After successful login, the JWT HttpOnly cookie is set by the backend
  // The user state will be updated by the auth context
  return response.data;
};

/**
 * Get the currently authenticated user
 * - Reads user from /auth/me endpoint
 * - Relies on JWT HttpOnly cookie being present
 */
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data.user;
};

/**
 * Logout the current user
 * - Clears the JWT HttpOnly cookie on the server
 * - Emits a logout event
 */
export const logoutUser = async () => {
  await requestWithCsrf((token) => api.post('/auth/logout', {}, {
    headers: { 'X-CSRF-TOKEN': token },
  }));

  // Clear the local csrf token state
  csrfToken = null;
};

/**
 * Initialize authentication on app startup
 * - Checks if user is already logged in (via JWT cookie)
 * - Fetches user profile
 * - Sets up CSRF token
 */
export const initializeAuth = async () => {
  try {
    await getCsrfToken();
  } catch {
    // Authentication can still be checked when the API is temporarily unavailable.
  }

  // Try to get the current user (will fail if not authenticated,
  // but that's ok - the auth context will handle it)
  try {
    const user = await getCurrentUser();
    return { user, isAuthenticated: true };
  } catch (error) {
    // User not authenticated - that's fine for initialization
    return { user: null, isAuthenticated: false };
  }
};
