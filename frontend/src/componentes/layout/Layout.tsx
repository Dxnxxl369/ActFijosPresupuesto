import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexto/AuthContext';
import { useTheme } from '../../contexto/ThemeContext';
import Boton from '../ui/Boton';
import { /*...,*/ Building2, Tag, MapPin, CircleDollarSign } from 'lucide-react';

import { 
    LayoutDashboard, Briefcase, Users, Building, FileText, Landmark, KeyRound, 
    LogOut, ChevronLeft, ChevronRight, Sun, Moon, Droplets, 
} from 'lucide-react';

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/activos-fijos", label: "Activos Fijos", icon: Landmark },
  { href: "/empleados", label: "Empleados", icon: Users },
  { href: "/departamentos", label: "Departamentos", icon: Building },
  { href: "/cargos", label: "Cargos", icon: Briefcase },
  { href: "/proveedores", label: "Proveedores", icon: Building2 },
  { href: "/categorias-activos", label: "Categorías", icon: Tag },
  { href: "/presupuestos", label: "Presupuestos", icon: FileText },
  { href: "/ubicaciones", label: "Ubicaciones", icon: MapPin },
  { href: "/roles", label: "Roles y Permisos", icon: KeyRound },
];

const Layout: React.FC = () => {
  const { logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarAbierto, setSidebarAbierto] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]">
      {/* --- SIDEBAR --- */}
      <aside className={`transition-all duration-300 ${sidebarAbierto ? 'w-64' : 'w-20'} bg-[var(--color-sidebar-bg)] text-[var(--color-sidebar-text)] flex flex-col shadow-lg`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          {sidebarAbierto && <span className="text-xl font-bold">ActFijo App</span>}
          <button onClick={() => setSidebarAbierto(!sidebarAbierto)} className="p-1 rounded-full hover:bg-white/10">
            {sidebarAbierto ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
        <nav className="flex-grow p-2">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`flex items-center p-3 mt-1 text-sm rounded-lg transition-colors duration-200 ${isActive ? 'bg-[var(--color-sidebar-active-bg)] text-white font-semibold' : 'hover:bg-[var(--color-sidebar-hover-bg)]'}`}
              >
                <link.icon className="w-5 h-5" />
                {sidebarAbierto && <span className="ml-4">{link.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center px-6 py-3 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)] shadow-sm">
          <div>{/* Espacio para breadcrumbs o título de la página */}</div>
          <div className="flex items-center gap-4">
            {/* Selector de Tema */}
            <div className="flex items-center gap-2">
                <button onClick={() => setTheme('light')} className={`p-1.5 rounded-md ${theme === 'light' ? 'bg-blue-200' : ''}`}><Sun size={20} /></button>
                <button onClick={() => setTheme('dark')} className={`p-1.5 rounded-md ${theme === 'dark' ? 'bg-gray-700' : ''}`}><Moon size={20} /></button>
                <button onClick={() => setTheme('ocean')} className={`p-1.5 rounded-md ${theme === 'ocean' ? 'bg-sky-200' : ''}`}><Droplets size={20} /></button>
            </div>
            <Boton variant="danger" onClick={handleLogout}>
              <LogOut size={16} className="mr-2" />
              {sidebarAbierto && 'Cerrar Sesión'}
            </Boton>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default Layout;