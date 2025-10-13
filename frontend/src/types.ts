// src/types.ts

// --- INTERFACES PARA DATOS ANIDADOS (READ) ---

export interface Departamento {
  id: string;
  nombre: string;
}

export interface Cargo {
  id: string;
  nombre: string;
  descripcion?: string | null;
}

export interface Rol {
    id: string;
    nombre: string;
}

// --- INTERFACES PARA PAYLOADS (CREATE/UPDATE) ---

export interface CargoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface EmpleadoPayload {
  ci: string;
  apellido_p: string;
  apellido_m: string;
  direccion: string;
  telefono: string;
  sueldo: number | string;
  id_cargo: string;
  id_departamento: string;
  roles: string[]; // Array de UUIDs de roles
  // Datos para el usuario de Django
  usuario_username: string;
  usuario_password?: string;
  usuario_first_name: string;
  usuario_email: string;
}

// --- INTERFAZ COMPLETA PARA LEER UN EMPLEADO ---
// Esta es la versión corregida que incluye los campos que faltaban.
export interface Empleado {
  id: string;
  ci: string;
  apellido_p: string;
  apellido_m: string;
  direccion: string;
  telefono: string;
  sueldo: string; // DRF envía DecimalField como string
  usuario: {
    id: number;
    username: string;
    first_name: string;
    email: string;
  };
  id_cargo: Cargo;
  id_departamento: Departamento;
  roles: Rol[]; // Un array de objetos Rol
}


// --- OTRAS INTERFACES QUE NECESITARÁS ---

export interface PresupuestoPayload {
    id_departamento: string;
    monto: number | string;
    fecha: string; // "YYYY-MM-DD"
    descripcion?: string | null;
}

export interface ActivoFijoPayload {
  nombre: string;
  codigo_interno: string;
  valor_actual: number | string;
  fecha_adquisicion: string;
  vida_util: number;
  id_cat: string;
  id_estado: string;
  id_ubicacion: string;
  id_proveedor?: string | null;
}

// Interfaz para leer un ActivoFijo (añádelo para tu otra página)
export interface ActivoFijo {
    id: string;
    nombre: string;
    codigo_interno: string;
    valor_actual: string;
    fecha_adquisicion: string;
    vida_util: number;
    id_cat: { id: string, nombre: string };
    id_estado: { id: string, nombre: string };
    id_ubicacion: { id: string, nombre: string };
    id_proveedor: { id: string, nombre: string } | null;
}