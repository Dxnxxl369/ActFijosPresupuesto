// src/servicios/categoriaActivoServicio.ts
import apiClient from './authServicio';
import type { CategoriaActivo, CategoriaActivoPayload } from '../types';

const endpoint = '/categorias-activos/';

export const obtenerCategoriasActivos = () => apiClient.get<CategoriaActivo[]>(endpoint);
export const crearCategoriaActivo = (data: CategoriaActivoPayload) => apiClient.post<CategoriaActivo>(endpoint, data);
export const actualizarCategoriaActivo = (id: string, data: Partial<CategoriaActivoPayload>) => apiClient.put<CategoriaActivo>(`${endpoint}/${id}/`, data);
export const eliminarCategoriaActivo = (id: string) => apiClient.delete(`${endpoint}/${id}/`);