// src/servicios/proveedorServicio.ts
import apiClient from './authServicio';
import type { Proveedor, ProveedorPayload } from '../types';

const endpoint = '/proveedores/';

export const obtenerProveedores = () => apiClient.get<Proveedor[]>(endpoint);
export const crearProveedor = (data: ProveedorPayload) => apiClient.post<Proveedor>(endpoint, data);
export const actualizarProveedor = (id: string, data: Partial<ProveedorPayload>) => apiClient.put<Proveedor>(`${endpoint}/${id}/`, data);
export const desactivarProveedor = (id: string) => apiClient.delete(`${endpoint}/${id}/`);
export const reactivarProveedor = (id: string) => apiClient.post(`${endpoint}${id}/reactivar/`);
export const obtenerProveedoresInactivos = () => apiClient.get<Proveedor[]>(`${endpoint}inactivos/`);