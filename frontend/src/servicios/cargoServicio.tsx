// src/servicios/cargoServicio.ts
import apiClient from './authServicio';
import type { Cargo, CargoPayload } from '../types';

const endpoint = '/cargos/';

export const obtenerCargos = () => {
    return apiClient.get<Cargo[]>(endpoint);
};

export const crearCargo = (data: CargoPayload) => {
    return apiClient.post<Cargo>(endpoint, data);
};

export const actualizarCargo = (id: string, data: Partial<CargoPayload>) => {
    return apiClient.put<Cargo>(`${endpoint}/${id}/`, data);
};

export const eliminarCargo = (id: string) => {
    return apiClient.delete(`${endpoint}/${id}/`);
};