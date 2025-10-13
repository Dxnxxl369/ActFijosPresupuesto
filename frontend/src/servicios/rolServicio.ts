// src/servicios/rolServicio.ts
import apiClient from './authServicio';
import type { Rol, RolPayload } from '../types';

const endpoint = '/roles/';

export const obtenerRoles = () => {
    return apiClient.get<Rol[]>(endpoint);
};

export const crearRol = (data: RolPayload) => {
    return apiClient.post<Rol>(endpoint, data);
};

export const actualizarRol = (id: string, data: Partial<RolPayload>) => {
    return apiClient.put<Rol>(`${endpoint}/${id}/`, data);
};

export const eliminarRol = (id: string) => {
    return apiClient.delete(`${endpoint}/${id}/`);
};