// src/servicios/ubicacionServicio.ts
import apiClient from './authServicio';
import type { Ubicacion, UbicacionPayload } from '../types';

const endpoint = '/ubicaciones/';

export const obtenerUbicaciones = () => apiClient.get<Ubicacion[]>(endpoint);
export const crearUbicacion = (data: UbicacionPayload) => apiClient.post<Ubicacion>(endpoint, data);
export const actualizarUbicacion = (id: string, data: Partial<UbicacionPayload>) => apiClient.put<Ubicacion>(`${endpoint}/${id}/`, data);
export const eliminarUbicacion = (id: string) => apiClient.delete(`${endpoint}/${id}/`);