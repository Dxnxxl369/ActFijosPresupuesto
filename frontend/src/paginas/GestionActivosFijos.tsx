// src/paginas/GestionActivosFijos.tsx
import React, { useEffect, useState } from 'react';
import { obtenerActivosFijos, crearActivoFijo, actualizarActivoFijo, eliminarActivoFijo, obtenerCategorias, obtenerEstados, obtenerUbicaciones } from '../servicios/activoFijoServicio';
import type { ActivoFijo, ActivoFijoPayload, CategoriaActivo, Estado, Ubicacion } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

const estadoInicialFormulario: ActivoFijoPayload = {
  nombre: '',
  codigo_interno: '',
  valor_actual: '',
  fecha_adquisicion: '',
  vida_util: 0,
  id_cat: '',
  id_estado: '',
  id_ubicacion: '',
  id_proveedor: null,
};

const GestionActivosFijos: React.FC = () => {
    const [activos, setActivos] = useState<ActivoFijo[]>([]);
    const [categorias, setCategorias] = useState<CategoriaActivo[]>([]);
    const [estados, setEstados] = useState<Estado[]>([]);
    const [ubicaciones, setUbicaciones] = useState<Ubicacion[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
  
    const [modalAbierto, setModalAbierto] = useState(false);
    const [editando, setEditando] = useState(false);
    const [itemActual, setItemActual] = useState<ActivoFijoPayload & { id?: string }>(estadoInicialFormulario);
  
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const [resActivos, resCategorias, resEstados, resUbicaciones] = await Promise.all([
            obtenerActivosFijos(),
            obtenerCategorias(),
            obtenerEstados(),
            obtenerUbicaciones()
        ]);
        setActivos(resActivos.data);
        setCategorias(resCategorias.data);
        setEstados(resEstados.data);
        setUbicaciones(resUbicaciones.data);
        setError('');
      } catch (err) {
        setError('No se pudieron cargar los datos para Activos Fijos.');
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      cargarDatos();
    }, []);

    const handleAbrirModal = (activo: ActivoFijo | null = null) => {
        if (activo) {
            setItemActual({
                id: activo.id,
                nombre: activo.nombre,
                codigo_interno: activo.codigo_interno,
                valor_actual: activo.valor_actual,
                fecha_adquisicion: activo.fecha_adquisicion,
                vida_util: activo.vida_util,
                id_cat: activo.id_cat.id,
                id_estado: activo.id_estado.id,
                id_ubicacion: activo.id_ubicacion.id,
                id_proveedor: activo.id_proveedor?.id || null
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
        setItemActual(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editando && itemActual.id) {
                await actualizarActivoFijo(itemActual.id, itemActual);
            } else {
                await crearActivoFijo(itemActual);
            }
            cargarDatos();
            handleCerrarModal();
        } catch (error) {
            console.error("Error al guardar el activo:", error);
        }
    };

    const handleEliminar = async (id: string) => {
        if(window.confirm('¿Seguro que quieres eliminar este activo?')) {
            await eliminarActivoFijo(id);
            cargarDatos();
        }
    }
  
    if (loading) return <p>Cargando...</p>;
    if (error) return <p className="text-red-500">{error}</p>;
  
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Gestión de Activos Fijos</h1>
          <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Activo</Boton>
        </div>
  
        <div className="bg-[var(--color-bg-primary)] shadow-md rounded-lg overflow-hidden border border-[var(--color-border)]">
          <table className="min-w-full divide-y divide-[var(--color-border)]">
            <thead className="bg-[var(--color-bg-secondary)]">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Nombre</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Código</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Valor Actual</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-text-secondary)] uppercase">Categoría</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-[var(--color-text-secondary)] uppercase">Acciones</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
                {activos.map((activo) => (
                <tr key={activo.id} className="hover:bg-[var(--color-bg-secondary)]">
                    <td className="px-6 py-4 text-sm font-medium text-[var(--color-text-primary)]">{activo.nombre}</td>
                    <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">{activo.codigo_interno}</td>
                    <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">${activo.valor_actual}</td>
                    <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">{activo.id_cat.nombre}</td>
                    <td className="px-6 py-4 text-sm font-medium text-right space-x-2">
                        <Boton variant="secondary" onClick={() => handleAbrirModal(activo)}><Edit size={16}/></Boton>
                        <Boton variant="danger" onClick={() => handleEliminar(activo.id)}><Trash2 size={16}/></Boton>
                    </td>
                </tr>
                ))}
            </tbody>
          </table>
        </div>
        
        <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Activo Fijo' : 'Nuevo Activo Fijo'}>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"><Input label="Nombre del Activo" name="nombre" value={itemActual.nombre || ''} onChange={handleChange} required /></div>
                <Input label="Código Interno" name="codigo_interno" value={itemActual.codigo_interno || ''} onChange={handleChange} required />
                <Input label="Valor de Adquisición" name="valor_actual" type="number" step="0.01" value={itemActual.valor_actual || ''} onChange={handleChange} required />
                <Input label="Fecha de Adquisición" name="fecha_adquisicion" type="date" value={itemActual.fecha_adquisicion || ''} onChange={handleChange} required />
                <Input label="Vida Útil (años)" name="vida_util" type="number" value={itemActual.vida_util || ''} onChange={handleChange} required />
                
                {/* Selects para las relaciones */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Categoría</label>
                    <select name="id_cat" value={itemActual.id_cat || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500">
                        <option value="">Seleccione una categoría</option>
                        {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Estado</label>
                    <select name="id_estado" value={itemActual.id_estado || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500">
                        <option value="">Seleccione un estado</option>
                        {estados.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
                    </select>
                </div>
                
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Ubicación</label>
                    <select name="id_ubicacion" value={itemActual.id_ubicacion || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500">
                        <option value="">Seleccione una ubicación</option>
                        {ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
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
  
  export default GestionActivosFijos;