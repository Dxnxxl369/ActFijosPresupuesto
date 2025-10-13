// src/servicios/departamentoServicio.ts
import apiClient from './authServicio';
import type { Departamento, DepartamentoPayload } from '../types';

const endpoint = '/departamentos/';

export const obtenerDepartamentos = () => {
    return apiClient.get<Departamento[]>(endpoint);
};

export const crearDepartamento = (data: DepartamentoPayload) => {
    return apiClient.post<Departamento>(endpoint, data);
};

export const actualizarDepartamento = (id: string, data: Partial<DepartamentoPayload>) => {
    return apiClient.put<Departamento>(`${endpoint}/${id}/`, data);
};

export const eliminarDepartamento = (id: string) => {
    return apiClient.delete(`${endpoint}/${id}/`);
};