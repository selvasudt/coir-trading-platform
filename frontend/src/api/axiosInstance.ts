import axios from 'axios';
import keycloak from '../auth/keycloak';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (keycloak.token) {
      config.headers['Authorization'] = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized access. Redirecting to login...');
      keycloak.login();
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
