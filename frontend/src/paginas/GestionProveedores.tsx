// src/paginas/GestionProveedores.tsx
import React, { useEffect, useState } from 'react';
import { obtenerProveedores, crearProveedor, actualizarProveedor, desactivarProveedor, reactivarProveedor, obtenerProveedoresInactivos } from '../servicios/proveedorServicio';
import type { Proveedor, ProveedorPayload } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus, RotateCw } from 'lucide-react';

const estadoInicialFormulario: ProveedorPayload = { nombre: '', nit: '', pais: '', email: '', telefono: '', direccion: '' };

const GestionProveedores: React.FC = () => {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [itemActual, setItemActual] = useState<Partial<Proveedor>>(estadoInicialFormulario);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const response = await obtenerProveedores();
      setProveedores(response.data);
      setError('');
    } catch (err) {
      setError('No se pudieron cargar los proveedores.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleAbrirModal = (proveedor: Proveedor | null = null) => {
    if (proveedor) {
      setItemActual(proveedor);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editando && 'id' in itemActual) {
        await actualizarProveedor(itemActual.id!, itemActual);
      } else {
        await crearProveedor(itemActual as ProveedorPayload);
      }
      cargarDatos();
      handleCerrarModal();
    } catch (error) {
      console.error("Error al guardar el proveedor:", error);
    }
  };

  const handleDesactivar = async (id: string) => {
    if (window.confirm('¿Seguro que quieres desactivar este proveedor? No se borrará permanentemente.')) {
      try {
        await desactivarProveedor(id);
        cargarDatos();
      } catch (error) {
        console.error("Error al desactivar:", error);
      }
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Gestión de Proveedores</h1>
        <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Proveedor</Boton>
      </div>

      <div className="bg-[var(--color-bg-primary)] shadow-md rounded-lg overflow-hidden border border-[var(--color-border)]">
        <table className="min-w-full divide-y divide-[var(--color-border)]">
          <thead className="bg-[var(--color-bg-secondary)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">NIT</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">País</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-secondary)] uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {proveedores.map((prov) => (
              <tr key={prov.id} className="hover:bg-[var(--color-bg-secondary)]">
                <td className="px-6 py-4 text-sm font-medium text-[var(--color-text-primary)]">{prov.nombre}</td>
                <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">{prov.nit}</td>
                <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">{prov.pais}</td>
                <td className="px-6 py-4 text-sm font-medium text-right space-x-2">
                  <Boton variant="secondary" onClick={() => handleAbrirModal(prov)}><Edit size={16}/></Boton>
                  <Boton variant="danger" onClick={() => handleDesactivar(prov.id)}><Trash2 size={16}/></Boton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Proveedor' : 'Nuevo Proveedor'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre" name="nombre" value={itemActual.nombre || ''} onChange={handleChange} required />
          <Input label="NIT" name="nit" value={itemActual.nit || ''} onChange={handleChange} required />
          <Input label="País" name="pais" value={itemActual.pais || ''} onChange={handleChange} required />
          <Input label="Email" name="email" type="email" value={itemActual.email || ''} onChange={handleChange} />
          <Input label="Teléfono" name="telefono" value={itemActual.telefono || ''} onChange={handleChange} />
          <Input label="Dirección" name="direccion" value={itemActual.direccion || ''} onChange={handleChange} />
          <div className="flex justify-end space-x-2 pt-4">
            <Boton variant="secondary" type="button" onClick={handleCerrarModal}>Cancelar</Boton>
            <Boton type="submit">Guardar</Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GestionProveedores;