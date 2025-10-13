// src/paginas/Dashboard.tsx
import React from 'react';
import { Briefcase, Users, Landmark, FileText } from 'lucide-react';

// -- Componente StatCard (puedes moverlo a componentes/ui/StatCard.tsx) --
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
}
const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon }) => (
  <div className="bg-[var(--color-bg-primary)] p-6 rounded-xl shadow-md border border-[var(--color-border)] flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-[var(--color-text-secondary)]">{title}</p>
      <p className="text-3xl font-bold text-[var(--color-text-primary)] mt-1">{value}</p>
    </div>
    <div className="bg-blue-100 p-3 rounded-full">
      <Icon className="text-blue-600" size={24} />
    </div>
  </div>
);
// --------------------------------------------------------------------------

const Dashboard: React.FC = () => {
  const stats = { cargos: 5, empleados: 12, activos: 42, presupuestos: 3 };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Hola, ¡Bienvenido! 👋</h1>
      <p className="mt-1 text-[var(--color-text-secondary)]">Monitorea el pulso de tu empresa en tiempo real.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <StatCard title="Cargos Registrados" value={stats.cargos} icon={Briefcase} />
        <StatCard title="Empleados Activos" value={stats.empleados} icon={Users} />
        <StatCard title="Activos Fijos" value={stats.activos} icon={Landmark} />
        <StatCard title="Presupuestos" value={stats.presupuestos} icon={FileText} />
      </div>
      
      <div className="mt-8 p-6 bg-[var(--color-bg-primary)] rounded-lg shadow-md border border-[var(--color-border)] text-center">
        <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">Análisis Visual</h2>
        <p className="mt-4 text-[var(--color-text-secondary)]">
          Próximamente: Gráficos de depreciación de activos y ejecución de presupuestos.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;