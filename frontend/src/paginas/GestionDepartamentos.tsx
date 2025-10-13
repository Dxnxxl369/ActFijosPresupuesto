// src/paginas/GestionDepartamentos.tsx
import React, { useEffect, useState } from 'react';
import { obtenerDepartamentos, crearDepartamento, actualizarDepartamento, eliminarDepartamento } from '../servicios/departamentoServicio';
import type { Departamento, DepartamentoPayload } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

const estadoInicialFormulario: DepartamentoPayload = { nombre: '', descripcion: '' };

const GestionDepartamentos: React.FC = () => {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [itemActual, setItemActual] = useState<Departamento | DepartamentoPayload>(estadoInicialFormulario);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const response = await obtenerDepartamentos();
      setDepartamentos(response.data);
      setError('');
    } catch (err) {
      setError('No se pudieron cargar los departamentos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleAbrirModal = (departamento: Departamento | null = null) => {
    if (departamento) {
      setItemActual(departamento);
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
        await actualizarDepartamento(itemActual.id!, itemActual);
      } else {
        await crearDepartamento(itemActual as DepartamentoPayload);
      }
      cargarDatos();
      handleCerrarModal();
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const handleEliminar = async (id: string) => {
    if (window.confirm('¿Seguro que quieres eliminar este departamento?')) {
      try {
        await eliminarDepartamento(id);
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
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Gestión de Departamentos</h1>
        <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Departamento</Boton>
      </div>

      <div className="bg-[var(--color-bg-primary)] shadow-md rounded-lg overflow-hidden border border-[var(--color-border)]">
        <table className="min-w-full divide-y divide-[var(--color-border)]">
          <thead className="bg-[var(--color-bg-secondary)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">Descripción</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {departamentos.map((depto) => (
              <tr key={depto.id} className="hover:bg-[var(--color-bg-secondary)]">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[var(--color-text-primary)]">{depto.nombre}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">{depto.descripcion}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right space-x-2">
                  <Boton variant="secondary" onClick={() => handleAbrirModal(depto)}><Edit size={16}/></Boton>
                  <Boton variant="danger" onClick={() => handleEliminar(depto.id)}><Trash2 size={16}/></Boton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Departamento' : 'Nuevo Departamento'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre" name="nombre" value={itemActual.nombre || ''} onChange={handleChange} required />
          <Input label="Descripción" name="descripcion" value={itemActual.descripcion || ''} onChange={handleChange} />
          <div className="flex justify-end space-x-2 pt-4">
            <Boton variant="secondary" type="button" onClick={handleCerrarModal}>Cancelar</Boton>
            <Boton type="submit">Guardar</Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default GestionDepartamentos;