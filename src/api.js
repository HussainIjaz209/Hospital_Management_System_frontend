/**
 * Central API configuration.
 *
 * In development: VITE_API_URL is undefined → API_BASE = '' → Vite proxy
 *   routes /api/* to http://localhost:5000 (see vite.config.js).
 *
 * In production (Vercel): VITE_API_URL is set to the deployed backend URL
 *   via the Vercel environment variable, e.g.:
 *   https://hospital-management-system-backend-two.vercel.app
 */
export const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Authenticated fetch helper.
 * Prepends API_BASE to every path so components never hardcode the host.
 *
 * @param {string} path  - e.g. '/api/patients'
 * @param {object} options - standard fetch options
 * @returns {Promise<any>} parsed JSON response
 */
export const apiFetch = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    throw new Error('Unauthorized');
  }

  return response.json();
};
