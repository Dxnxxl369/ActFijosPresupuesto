// src/servicios/permisoServicio.ts
import apiClient from './authServicio';
import type { Permiso } from '../types';

const endpoint = '/permisos/';

// Los permisos son de solo lectura
export const obtenerPermisos = () => {
    return apiClient.get<Permiso[]>(endpoint);
};