// src/types.ts
// Este archivo es la ÚNICA fuente de verdad para todos los tipos de datos de la aplicación.

// --- INTERFACES PARA PAYLOADS (Lo que se envía para CREAR/ACTUALIZAR) ---

/*export interface CargoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface DepartamentoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface RolPayload {
  nombre: string;
  permisos: string[]; // Un array de UUIDs de los permisos
}

export interface ProveedorPayload {
  nombre: string;
  nit: string;
  email?: string | null;
  telefono?: string | null;
  pais: string;
  direccion?: string | null;
}

export interface CategoriaActivoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface UbicacionPayload {
  nombre: string;
  direccion?: string | null;
  detalle?: string | null;
}

export interface ActivoFijoPayload {
  nombre: string;
  codigo_interno: string;
  valor_actual: number | string;
  fecha_adquisicion: string; // "YYYY-MM-DD"
  vida_util: number;
  id_cat: string;
  id_estado: string;
  id_ubicacion: string;
  id_proveedor?: string | null;
}

export interface PresupuestoPayload {
    id_departamento: string;
    monto: number | string;
    fecha: string; // "YYYY-MM-DD"
    descripcion?: string | null;
}

export interface DetallePresupuestoPayload {
    id_presupuesto: string;
    monto: number | string;
    detalle: string;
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
  roles: string[]; // Array de UUIDs de los roles
  // Datos para el usuario de Django
  usuario_username: string;
  usuario_password?: string;
  usuario_first_name: string;
  usuario_email: string;
}


// --- INTERFACES PARA OBJETOS COMPLETOS (Lo que se recibe de la API - READ) ---

export interface Cargo {
  id: string;
  nombre: string;
  descripcion?: string | null;
}

export interface Departamento {
  id: string;
  nombre: string;
  descripcion?: string | null;
}

export interface Permiso {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface Rol {
  id: string;
  nombre: string;
  permisos: Permiso[]; // Un array de objetos Permiso
}

export interface Proveedor extends ProveedorPayload {
  id: string;
  estado: string;
}

export interface CategoriaActivo extends CategoriaActivoPayload {
  id: string;
}

export interface Ubicacion extends UbicacionPayload {
  id: string;
}

export interface Estado {
  id: string;
  nombre: string;
}

export interface DetallePresupuesto extends DetallePresupuestoPayload {
    id: string;
}

export interface Presupuesto extends PresupuestoPayload {
  id: string;
  detalles: DetallePresupuesto[]; // Detalles anidados
  // Cuando leemos un presupuesto, id_departamento es un objeto
  id_departamento: Departamento; 
}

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

export interface ActivoFijo {
    id: string;
    nombre: string;
    codigo_interno: string;
    valor_actual: string;
    fecha_adquisicion: string;
    vida_util: number;
    id_cat: CategoriaActivo;
    id_estado: Estado;
    id_ubicacion: Ubicacion;
    id_proveedor: { id: string, nombre: string } | null;
}
*/
// src/types.ts
// Este archivo centraliza la "forma" de nuestros datos.

// --- INTERFACES PARA PAYLOADS (Lo que se envía para CREAR/ACTUALIZAR) ---

export interface CargoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface DepartamentoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface RolPayload {
  nombre: string;
  permisos: string[]; // Un array de UUIDs de los permisos
}

export interface ProveedorPayload {
  nombre: string;
  nit: string;
  email?: string | null;
  telefono?: string | null;
  pais: string;
  direccion?: string | null;
}

export interface CategoriaActivoPayload {
  nombre: string;
  descripcion?: string | null;
}

export interface UbicacionPayload {
  nombre: string;
  direccion?: string | null;
  detalle?: string | null;
}

export interface ActivoFijoPayload {
  nombre: string;
  codigo_interno: string;
  valor_actual: number | string;
  fecha_adquisicion: string; // "YYYY-MM-DD"
  vida_util: number;
  id_cat: string;
  id_estado: string;
  id_ubicacion: string;
  id_proveedor?: string | null;
}

export interface PresupuestoPayload {
  id_departamento: string; // Al crear/editar, enviamos el ID como string
  monto: number | string;
  fecha: string; // "YYYY-MM-DD"
  descripcion?: string | null;
}

export interface DetallePresupuestoPayload {
  id_presupuesto: string;
  monto: number | string;
  detalle: string;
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
  roles: string[];
  usuario_username: string;
  usuario_password?: string;
  usuario_first_name: string;
  usuario_email: string;
}

// --- INTERFACES PARA OBJETOS COMPLETOS (Lo que se recibe de la API - READ) ---

export interface Cargo {
  id: string;
  nombre: string;
  descripcion?: string | null;
}

export interface Departamento {
  id: string;
  nombre: string;
  descripcion?: string | null;
}

export interface Permiso {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface Rol {
  id: string;
  nombre: string;
  permisos: Permiso[];
}

export interface Proveedor extends ProveedorPayload {
  id: string;
  estado: string;
}

export interface CategoriaActivo extends CategoriaActivoPayload {
  id: string;
}

export interface Ubicacion extends UbicacionPayload {
  id: string;
}

export interface Estado {
  id: string;
  nombre: string;
}

export interface DetallePresupuesto extends DetallePresupuestoPayload {
  id: string;
}

// --- ESTA ES LA CORRECCIÓN CLAVE ---
export interface Presupuesto {
  id: string;
  monto: string; // DRF envía DecimalField como string
  fecha: string;
  descripcion?: string | null;
  id_departamento: Departamento; // Cuando leemos, es un objeto completo
  detalles: DetallePresupuesto[];
}

export interface Empleado {
  id: string;
  ci: string;
  apellido_p: string;
  apellido_m: string;
  direccion: string;
  telefono: string;
  sueldo: string;
  usuario: {
    id: number;
    username: string;
    first_name: string;
    email: string;
  };
  id_cargo: Cargo;
  id_departamento: Departamento;
  roles: Rol[];
}

export interface ActivoFijo {
  id: string;
  nombre: string;
  codigo_interno: string;
  valor_actual: string;
  fecha_adquisicion: string;
  vida_util: number;
  id_cat: CategoriaActivo;
  id_estado: Estado;
  id_ubicacion: Ubicacion;
  id_proveedor: { id: string, nombre: string } | null;
}