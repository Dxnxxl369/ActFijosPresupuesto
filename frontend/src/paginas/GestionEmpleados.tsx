// src/paginas/GestionEmpleados.tsx

import React, { useEffect, useState } from 'react';
import { obtenerEmpleados, crearEmpleado, actualizarEmpleado, eliminarEmpleado } from '../servicios/empleadoServicio';
import { obtenerCargos } from '../servicios/cargoServicio';
import { obtenerDepartamentos } from '../servicios/departamentoServicio';
import type { Empleado, EmpleadoPayload, Cargo, Departamento } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

// Estado inicial para el formulario al crear un nuevo empleado.
const estadoInicialFormulario: EmpleadoPayload = {
  usuario_username: '',
  usuario_first_name: '',
  usuario_email: '',
  usuario_password: '',
  ci: '',
  apellido_p: '',
  apellido_m: '',
  direccion: '',
  telefono: '',
  sueldo: '',
  id_cargo: '',
  id_departamento: '',
  roles: [],
};

const GestionEmpleados: React.FC = () => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [cargos, setCargos] = useState<Cargo[]>([]);
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  
  // Estado para manejar los datos del formulario.
  const [itemActual, setItemActual] = useState<EmpleadoPayload & { id?: string }>(estadoInicialFormulario);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const [resEmpleados, resCargos, resDepartamentos] = await Promise.all([
        obtenerEmpleados(),
        obtenerCargos(),
        obtenerDepartamentos(),
      ]);
      setEmpleados(resEmpleados.data);
      setCargos(resCargos.data);
      setDepartamentos(resDepartamentos.data);
    } catch (err) {
      setError('No se pudieron cargar los datos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleAbrirModal = (empleado: Empleado | null = null) => {
    if (empleado) {
      // --- ESTA ES LA PARTE CORREGIDA ---
      // Transformamos el objeto 'Empleado' a la forma que necesita el formulario ('EmpleadoPayload').
      setItemActual({
        id: empleado.id, // Guardamos el ID para saber que estamos editando
        usuario_username: empleado.usuario.username,
        usuario_first_name: empleado.usuario.first_name,
        usuario_email: empleado.usuario.email,
        ci: empleado.ci,
        apellido_p: empleado.apellido_p,
        apellido_m: empleado.apellido_m,
        direccion: empleado.direccion,
        telefono: empleado.telefono,
        sueldo: empleado.sueldo,
        id_cargo: empleado.id_cargo.id, // Extraemos solo el ID del objeto anidado
        id_departamento: empleado.id_departamento.id, // Extraemos solo el ID
        roles: empleado.roles.map(rol => rol.id), // Extraemos los IDs de los roles
      });
      setEditando(true);
    } else {
      setItemActual(estadoInicialFormulario);
      setEditando(false);
    }
    setModalAbierto(true);
  };
  
  const handleCerrarModal = () => setModalAbierto(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setItemActual(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editando && itemActual.id) {
        await actualizarEmpleado(itemActual.id, itemActual);
      } else {
        await crearEmpleado(itemActual);
      }
      cargarDatos(); // Recargamos los datos
      handleCerrarModal(); // Cerramos el modal
    } catch (error) {
      console.error("Error al guardar el empleado:", error);
      // Aquí podrías añadir un estado para mostrar un mensaje de error en el modal
    }
  };

  const handleEliminar = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este empleado?')) {
      try {
        await eliminarEmpleado(id);
        cargarDatos();
      } catch (error) {
        console.error("Error al eliminar el empleado:", error);
      }
    }
  };

  // ... (el resto del código JSX es el mismo que te pasé antes)
  // Aquí te lo incluyo completo para que no haya dudas.

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Empleados</h1>
        <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Empleado</Boton>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cargo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Departamento</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {empleados.map((empleado) => (
              <tr key={empleado.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{empleado.usuario.first_name} {empleado.apellido_p}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{empleado.usuario.email}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{empleado.id_cargo?.nombre || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{empleado.id_departamento?.nombre || 'N/A'}</td>
                <td className="px-6 py-4 text-sm font-medium text-right space-x-2">
                  <Boton variant="secondary" onClick={() => handleAbrirModal(empleado)}><Edit size={16}/></Boton>
                  <Boton variant="danger" onClick={() => handleEliminar(empleado.id)}><Trash2 size={16}/></Boton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Empleado' : 'Nuevo Empleado'}>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Nombre de Usuario" name="usuario_username" value={itemActual.usuario_username || ''} onChange={handleChange} required disabled={editando} />
          <Input label="Nombre" name="usuario_first_name" value={itemActual.usuario_first_name || ''} onChange={handleChange} required />
          <Input label="Apellido Paterno" name="apellido_p" value={itemActual.apellido_p || ''} onChange={handleChange} required />
          <Input label="Apellido Materno" name="apellido_m" value={itemActual.apellido_m || ''} onChange={handleChange} />
          <Input label="Email" name="usuario_email" type="email" value={itemActual.usuario_email || ''} onChange={handleChange} required />
          <Input label="Contraseña" name="usuario_password" type="password" placeholder={editando ? "Dejar en blanco para no cambiar" : ""} onChange={handleChange} required={!editando} />
          <Input label="CI" name="ci" value={itemActual.ci || ''} onChange={handleChange} required />
          <Input label="Teléfono" name="telefono" value={itemActual.telefono || ''} onChange={handleChange} />
          <Input label="Dirección" name="direccion" className="md:col-span-2" value={itemActual.direccion || ''} onChange={handleChange} />
          <Input label="Sueldo" name="sueldo" type="number" step="0.01" value={itemActual.sueldo || ''} onChange={handleChange} required />
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Departamento</label>
            <select name="id_departamento" value={itemActual.id_departamento || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option value="">Seleccione un departamento</option>
              {departamentos.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Cargo</label>
            <select name="id_cargo" value={itemActual.id_cargo || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option value="">Seleccione un cargo</option>
              {cargos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          
          <div className="md:col-span-2 flex justify-end space-x-2 pt-4">
            <Boton variant="secondary" type="button" onClick={handleCerrarModal}>Cancelar</Boton>
            <Boton type="submit">Guardar</Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GestionEmpleados;