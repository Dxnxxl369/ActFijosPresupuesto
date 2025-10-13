// src/servicios/activoFijoServicio.ts
import apiClient from './authServicio';
import type { ActivoFijo, ActivoFijoPayload, CategoriaActivo, Estado, Ubicacion } from '../types';

const endpoint = '/activos-fijos/';

export const obtenerActivosFijos = () => apiClient.get<ActivoFijo[]>(endpoint);
export const crearActivoFijo = (data: ActivoFijoPayload) => apiClient.post<ActivoFijo>(endpoint, data);
export const actualizarActivoFijo = (id: string, data: Partial<ActivoFijoPayload>) => apiClient.put<ActivoFijo>(`${endpoint}/${id}/`, data);
export const eliminarActivoFijo = (id: string) => apiClient.delete(`${endpoint}/${id}/`);

// Funciones auxiliares para obtener datos para los <select> del formulario
export const obtenerCategorias = () => apiClient.get<CategoriaActivo[]>('/categorias-activos/');
export const obtenerEstados = () => apiClient.get<Estado[]>('/estados/');
export const obtenerUbicaciones = () => apiClient.get<Ubicacion[]>('/ubicaciones/');