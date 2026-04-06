import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'unhealthy', database: error.message };
  }
};

export const getStatus = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    return { message: 'Offline', status: 'offline' };
  }
};

export default api;
