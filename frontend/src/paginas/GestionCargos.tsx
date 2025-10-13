// src/paginas/GestionCargos.tsx

import React, { useEffect, useState } from 'react';
import { obtenerCargos, crearCargo, actualizarCargo, eliminarCargo } from '../servicios/cargoServicio';
import type { Cargo, CargoPayload } from '../types';
import Boton from '../componentes/ui/Boton';
import Modal from '../componentes/ui/Modal';
import Input from '../componentes/ui/Input';
import { Edit, Trash2, Plus } from 'lucide-react';

// Define un estado inicial claro para el formulario de un nuevo cargo.
const estadoInicialFormulario: CargoPayload = {
    nombre: '',
    descripcion: '',
};

const GestionCargos: React.FC = () => {
    const [cargos, setCargos] = useState<Cargo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [modalAbierto, setModalAbierto] = useState(false);
    const [editando, setEditando] = useState(false);
    
    // CAMBIO CLAVE: El estado ahora puede ser un Cargo completo (con id) o un CargoPayload (sin id).
    const [itemActual, setItemActual] = useState<Cargo | CargoPayload>(estadoInicialFormulario);

    const cargarCargos = async () => {
        try {
            setLoading(true);
            const response = await obtenerCargos();
            setCargos(response.data);
        } catch (err) {
            setError('No se pudieron cargar los cargos.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarCargos();
    }, []);

    const handleAbrirModal = (cargo: Cargo | null = null) => {
        if (cargo) {
            setItemActual(cargo); // Guardamos el objeto completo, con su ID
            setEditando(true);
        } else {
            setItemActual(estadoInicialFormulario); // Usamos el estado inicial para un nuevo cargo
            setEditando(false);
        }
        setModalAbierto(true);
    };

    const handleCerrarModal = () => {
        setModalAbierto(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setItemActual(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Si 'itemActual' tiene un 'id', significa que estamos editando.
            if (editando && 'id' in itemActual) {
                await actualizarCargo(itemActual.id, {
                    nombre: itemActual.nombre,
                    descripcion: itemActual.descripcion,
                });
            } else {
                await crearCargo(itemActual as CargoPayload);
            }
            cargarCargos();
            handleCerrarModal();
        } catch (error) {
            console.error("Error al guardar el cargo:", error);
        }
    };

    const handleEliminar = async (id: string) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este cargo?')) {
            try {
                await eliminarCargo(id);
                cargarCargos();
            } catch (error) {
                console.error("Error al eliminar el cargo:", error);
            }
        }
    };

    if (loading) return <p>Cargando cargos...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Gestión de Cargos</h1>
                <Boton onClick={() => handleAbrirModal()}>
                    <Plus size={16} className="mr-2" /> Nuevo Cargo
                </Boton>
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {cargos.map((cargo) => (
                            <tr key={cargo.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{cargo.nombre}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{cargo.descripcion}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right space-x-2">
                                    <Boton variant="secondary" onClick={() => handleAbrirModal(cargo)}><Edit size={16} /></Boton>
                                    <Boton variant="danger" onClick={() => handleEliminar(cargo.id)}><Trash2 size={16} /></Boton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal abierto={modalAbierto} onClose={handleCerrarModal} titulo={editando ? 'Editar Cargo' : 'Nuevo Cargo'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* TypeScript ahora sabe que itemActual SIEMPRE tiene 'nombre' y 'descripcion' */}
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

export default GestionCargos;