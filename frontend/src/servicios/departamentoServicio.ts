// src/servicios/departamentoServicio.ts
import apiClient from './authServicio';
import type { Departamento } from '../types';

const endpoint = '/departamentos/';

export const obtenerDepartamentos = () => apiClient.get<Departamento[]>(endpoint);