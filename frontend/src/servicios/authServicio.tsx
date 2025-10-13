// src/servicios/authServicio.ts
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000'; // La URL de tu backend

interface Credenciales {
  username: string;
  password: string;
}

export const iniciarSesion = async (credenciales: Credenciales) => {
  try {
    const response = await axios.post(`${API_URL}/api/login/`, credenciales);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Error en el servicio de autenticación:', error);
    throw error;
  }
};

export const cerrarSesion = () => {
  localStorage.removeItem('token');
};

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;