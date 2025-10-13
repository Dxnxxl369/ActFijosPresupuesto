// src/paginas/GestionPresupuestos.tsx
import React, { useEffect, useState } from 'react';
import { obtenerPresupuestos, crearPresupuesto, actualizarPresupuesto, eliminarPresupuesto } from '../servicios/presupuestoServicio';
import { obtenerDepartamentos } from '../servicios/departamentoServicio';
import type { Presupuesto, PresupuestoPayload, Departamento } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

const estadoInicialFormulario: PresupuestoPayload = { id_departamento: '', monto: '', fecha: '' };

const GestionPresupuestos: React.FC = () => {
    const [presupuestos, setPresupuestos] = useState<Presupuesto[]>([]);
    const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [modalAbierto, setModalAbierto] = useState(false);
    const [editando, setEditando] = useState(false);
    const [itemActual, setItemActual] = useState<PresupuestoPayload & { id?: string }>(estadoInicialFormulario);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            const [resPresupuestos, resDepartamentos] = await Promise.all([
                obtenerPresupuestos(),
                obtenerDepartamentos(),
            ]);
            setPresupuestos(resPresupuestos.data);
            setDepartamentos(resDepartamentos.data);
            setError('');
        } catch (err) {
            setError('No se pudieron cargar los presupuestos.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const handleAbrirModal = (presupuesto: Presupuesto | null = null) => {
        if (presupuesto) {
            setItemActual({
                id: presupuesto.id,
                fecha: presupuesto.fecha,
                monto: presupuesto.monto,
                descripcion: presupuesto.descripcion,
                id_departamento: presupuesto.id_departamento.id, // Extraemos el ID como string para el formulario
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
                await actualizarPresupuesto(itemActual.id, itemActual);
            } else {
                await crearPresupuesto(itemActual);
            }
            cargarDatos();
            handleCerrarModal();
        } catch (error) {
            console.error("Error al guardar:", error);
        }
    };

    const handleEliminar = async (id: string) => {
        if (window.confirm('¿Seguro que quieres eliminar este presupuesto?')) {
            await eliminarPresupuesto(id);
            cargarDatos();
        }
    };

    if (loading) return <p>Cargando...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gestión de Presupuestos</h1>
                <Boton onClick={() => handleAbrirModal()}><Plus size={16} className="mr-2" /> Nuevo Presupuesto</Boton>
            </div>
            
            <div className="bg-white shadow-md rounded-lg overflow-hidden border">
                 <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase">Departamento</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase">Monto</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase">Fecha</th>
                            <th className="px-6 py-3 text-right text-xs font-medium uppercase">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {presupuestos.map(p => (
                            <tr key={p.id}>
                                <td className="px-6 py-4">{p.id_departamento.nombre}</td>
                                <td className="px-6 py-4">${p.monto}</td>
                                <td className="px-6 py-4">{p.fecha}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <Boton variant="secondary" onClick={() => handleAbrirModal(p)}><Edit size={16}/></Boton>
                                    <Boton variant="danger" onClick={() => handleEliminar(p.id)}><Trash2 size={16}/></Boton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
            </div>

            <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Presupuesto' : 'Nuevo Presupuesto'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Fecha" name="fecha" type="date" value={itemActual.fecha || ''} onChange={handleChange} required />
                    <Input label="Monto" name="monto" type="number" step="0.01" value={itemActual.monto || ''} onChange={handleChange} required />
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Departamento</label>
                        <select name="id_departamento" value={itemActual.id_departamento || ''} onChange={handleChange} required className="mt-1 block w-full p-2 border rounded-md">
                            <option value="">Seleccione un departamento</option>
                            {departamentos.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                        </select>
                    </div>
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

export default GestionPresupuestos;