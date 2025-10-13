
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexto/AuthContext';
import { ThemeProvider } from './contexto/ThemeContext';

import Login from './paginas/Login';
import Dashboard from './paginas/Dashboard';
import GestionCargos from './paginas/GestionCargos';

import RutaProtegida from './componentes/RutaProtegida';
import Layout from './componentes/layout/Layout';
import GestionEmpleados from './paginas/GestionEmpleados';
import GestionDepartamentos from './paginas/GestionDepartamentos';
import GestionRoles from './paginas/GestionRoles';
import GestionActivosFijos from './paginas/GestionActivosFijos'; 
import GestionProveedores from './paginas/GestionProveedores';
import GestionCategoriasActivos from './paginas/GestionCategoriasActivos';
import GestionUbicaciones from './paginas/GestionUbicaciones';
import GestionPresupuestos from './paginas/GestionPresupuestos';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route element={<RutaProtegida />}>
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/dashboard" />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="cargos" element={<GestionCargos />} />
                <Route path="empleados" element={<GestionEmpleados />} />
                <Route path="departamentos" element={<GestionDepartamentos />} />
                <Route path="roles" element={<GestionRoles />} />
                <Route path="activos-fijos" element={<GestionActivosFijos />} />
                {/* --- AÑADE ESTAS RUTAS --- */}
                <Route path="proveedores" element={<GestionProveedores />} />
                <Route path="categorias-activos" element={<GestionCategoriasActivos />} />
                <Route path="ubicaciones" element={<GestionUbicaciones />} />
                <Route path="presupuestos" element={<GestionPresupuestos />} />
              </Route>
            </Route>-

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>  
  );
};

export default App;
