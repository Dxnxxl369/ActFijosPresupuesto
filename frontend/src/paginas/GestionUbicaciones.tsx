// src/paginas/GestionUbicaciones.tsx
import React, { useEffect, useState } from 'react';
import { obtenerUbicaciones, crearUbicacion, actualizarUbicacion, eliminarUbicacion } from '../servicios/ubicacionServicio';
import type { Ubicacion, UbicacionPayload } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

const estadoInicialFormulario: UbicacionPayload = { nombre: '', direccion: '', detalle: '' };

const GestionUbicaciones: React.FC = () => {
  const [ubicaciones, setUbicaciones] = useState<Ubicacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [itemActual, setItemActual] = useState<Partial<Ubicacion>>(estadoInicialFormulario);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const response = await obtenerUbicaciones();
      setUbicaciones(response.data);
      setError('');
    } catch (err) {
      setError('No se pudieron cargar las ubicaciones.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleAbrirModal = (ubicacion: Ubicacion | null = null) => {
    if (ubicacion) {
      setItemActual(ubicacion);
      setEditando(true);
    } else {
      setItemActual(estadoInicialFormulario);
      setEditando(false);
    }
    setModalAbierto(true);
  };

  const handleCerrarModal = () => setModalAbierto(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setItemActual(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editando && 'id' in itemActual) {
        await actualizarUbicacion(itemActual.id!, itemActual);
      } else {
        await crearUbicacion(itemActual as UbicacionPayload);
      }
      cargarDatos();
      handleCerrarModal();
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const handleEliminar = async (id: string) => {
    if (window.confirm('¿Seguro que quieres eliminar esta ubicación?')) {
      try {
        await eliminarUbicacion(id);
        cargarDatos();
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Gestión de Ubicaciones</h1>
        <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nueva Ubicación</Boton>
      </div>

      <div className="bg-[var(--color-bg-primary)] shadow-md rounded-lg overflow-hidden border border-[var(--color-border)]">
        <table className="min-w-full divide-y divide-[var(--color-border)]">
          <thead className="bg-[var(--color-bg-secondary)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase">Dirección</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {ubicaciones.map((item) => (
              <tr key={item.id} className="hover:bg-[var(--color-bg-secondary)]">
                <td className="px-6 py-4 text-sm font-medium">{item.nombre}</td>
                <td className="px-6 py-4 text-sm">{item.direccion}</td>
                <td className="px-6 py-4 text-sm font-medium text-right space-x-2">
                  <Boton variant="secondary" onClick={() => handleAbrirModal(item)}><Edit size={16}/></Boton>
                  <Boton variant="danger" onClick={() => handleEliminar(item.id)}><Trash2 size={16}/></Boton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Ubicación' : 'Nueva Ubicación'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre" name="nombre" value={itemActual.nombre || ''} onChange={handleChange} required />
          <Input label="Dirección" name="direccion" value={itemActual.direccion || ''} onChange={handleChange} />
          <Input label="Detalle" name="detalle" value={itemActual.detalle || ''} onChange={handleChange} />
          <div className="flex justify-end space-x-2 pt-4">
            <Boton variant="secondary" type="button" onClick={handleCerrarModal}>Cancelar</Boton>
            <Boton type="submit">Guardar</Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GestionUbicaciones;