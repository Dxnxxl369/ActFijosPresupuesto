// src/servicios/empleadoServicio.ts
import apiClient from './authServicio';
import type { Empleado, EmpleadoPayload } from '../types';

const endpoint = '/empleados/';

export const obtenerEmpleados = () => apiClient.get<Empleado[]>(endpoint);
export const crearEmpleado = (data: EmpleadoPayload) => apiClient.post<Empleado>(endpoint, data);
export const actualizarEmpleado = (id: string, data: Partial<EmpleadoPayload>) => apiClient.put<Empleado>(`${endpoint}${id}/`, data);
export const eliminarEmpleado = (id: string) => apiClient.delete(`${endpoint}${id}/`);