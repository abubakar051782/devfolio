import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/devfolio/backend/api';

// withCredentials sends the PHP session cookie with every request.
const api = axios.create({ baseURL: API_URL, withCredentials: true });

// When the session has ended, tell AuthContext so it shows the login page.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url === '/auth/login.php';
    if (error.response?.status === 401 && !isLogin) {
      window.dispatchEvent(new Event('session-ended'));
    }
    return Promise.reject(error);
  }
);

// Text to show the user when a request fails.
export function getErrorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response) return `The server answered with an error (${error.response.status}).`;
  return 'Cannot reach the server. Check that Apache is running in XAMPP.';
}

// One message per form field, for example { email: 'Email is required.' }
export function getFieldErrors(error) {
  return error.response?.data?.errors ?? {};
}

export default api;
