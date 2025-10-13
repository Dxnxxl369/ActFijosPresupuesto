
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
                
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>  
  );
};

export default App;
