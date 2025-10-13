// src/paginas/GestionRoles.tsx
import React, { useEffect, useState } from 'react';
import { obtenerRoles, crearRol, actualizarRol, eliminarRol } from '../servicios/rolServicio';
import { obtenerPermisos } from '../servicios/permisoServicio';
import type { Rol, RolPayload, Permiso } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

const estadoInicialFormulario: RolPayload = { nombre: '', permisos: [] };

const GestionRoles: React.FC = () => {
  const [roles, setRoles] = useState<Rol[]>([]);
  const [permisos, setPermisos] = useState<Permiso[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [itemActual, setItemActual] = useState<RolPayload & { id?: string }>(estadoInicialFormulario);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const [resRoles, resPermisos] = await Promise.all([
        obtenerRoles(),
        obtenerPermisos(),
      ]);
      setRoles(resRoles.data);
      setPermisos(resPermisos.data);
      setError('');
    } catch (err) {
      setError('No se pudieron cargar los datos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);
  
  const handleAbrirModal = (rol: Rol | null = null) => {
    if (rol) {
      setItemActual({
        id: rol.id,
        nombre: rol.nombre,
        permisos: rol.permisos.map(p => p.id), // Extraemos los IDs para los checkboxes
      });
      setEditando(true);
    } else {
      setItemActual(estadoInicialFormulario);
      setEditando(false);
    }
    setModalAbierto(true);
  };

  const handleCerrarModal = () => setModalAbierto(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setItemActual(prev => ({ ...prev, [name]: value }));
  };

  const handlePermisoChange = (permisoId: string) => {
    setItemActual(prev => {
      const permisosActuales = prev.permisos || [];
      const nuevosPermisos = permisosActuales.includes(permisoId)
        ? permisosActuales.filter(id => id !== permisoId)
        : [...permisosActuales, permisoId];
      return { ...prev, permisos: nuevosPermisos };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editando && itemActual.id) {
        await actualizarRol(itemActual.id, itemActual);
      } else {
        await crearRol(itemActual);
      }
      cargarDatos();
      handleCerrarModal();
    } catch (error) {
      console.error("Error al guardar el rol:", error);
    }
  };
  
  const handleEliminar = async (id: string) => {
    if(window.confirm('¿Seguro?')) {
      await eliminarRol(id);
      cargarDatos();
    }
  }

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Roles y Permisos</h1>
        <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Rol</Boton>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-[var(--color-border)]">
          <thead className="bg-[var(--color-bg-secondary)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Permisos</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-secondary)] uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {roles.map((rol) => (
              <tr key={rol.id} className="hover:bg-[var(--color-bg-secondary)]">
                <td className="px-6 py-4 text-sm font-medium text-[var(--color-text-primary)]">{rol.nombre}</td>
                <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">
                    {rol.permisos.map(p => p.nombre).join(', ')}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-right space-x-2">
                  <Boton variant="secondary" onClick={() => handleAbrirModal(rol)}><Edit size={16}/></Boton>
                  <Boton variant="danger" onClick={() => handleEliminar(rol.id)}><Trash2 size={16}/></Boton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Rol' : 'Nuevo Rol'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre del Rol" name="nombre" value={itemActual.nombre || ''} onChange={handleChange} required />
          <div>
            <label className="block text-sm font-medium text-gray-700">Permisos</label>
            <div className="mt-2 grid grid-cols-2 gap-2 border p-3 rounded-md max-h-60 overflow-y-auto">
              {permisos.map(permiso => (
                <label key={permiso.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={itemActual.permisos.includes(permiso.id)}
                    onChange={() => handlePermisoChange(permiso.id)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{permiso.nombre}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Boton variant="secondary" type="button" onClick={handleCerrarModal}>Cancelar</Boton>
            <Boton type="submit">Guardar</Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GestionRoles;