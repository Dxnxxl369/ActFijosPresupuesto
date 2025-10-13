// src/servicios/presupuestoServicio.ts
import apiClient from './authServicio';
import type { Presupuesto, PresupuestoPayload } from '../types';

const endpoint = '/presupuestos/';

export const obtenerPresupuestos = () => apiClient.get<Presupuesto[]>(endpoint);
export const crearPresupuesto = (data: PresupuestoPayload) => apiClient.post<Presupuesto>(endpoint, data);
export const actualizarPresupuesto = (id: string, data: Partial<PresupuestoPayload>) => apiClient.put<Presupuesto>(`${endpoint}/${id}/`, data);
export const eliminarPresupuesto = (id: string) => apiClient.delete(`${endpoint}/${id}/`);