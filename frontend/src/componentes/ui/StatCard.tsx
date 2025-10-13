// src/componentes/ui/StatCard.tsx
import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  color: 'green' | 'blue' | 'red' | 'yellow';
}

const colorClasses = {
    green: { bg: 'bg-green-100', text: 'text-green-800', icon: 'text-green-600', change: 'text-green-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-800', icon: 'text-blue-600', change: 'text-blue-600' },
    red: { bg: 'bg-red-100', text: 'text-red-800', icon: 'text-red-600', change: 'text-red-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: 'text-yellow-600', change: 'text-yellow-600' },
};

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, change, changeType, color }) => {
  const colors = colorClasses[color];

  return (
    <div className={`p-4 rounded-lg shadow-md ${colors.bg}`}>
      <div className="flex justify-between items-start">
        <p className={`text-sm font-medium ${colors.text}`}>{title}</p>
        <div className={`p-2 rounded ${colors.bg}`}>
          <Icon className={colors.icon} size={24} />
        </div>
      </div>
      <p className={`text-3xl font-bold mt-2 ${colors.text}`}>{value}</p>
      {change && (
        <p className={`text-xs mt-1 ${colors.change}`}>
          {change} vs mes anterior
        </p>
      )}
    </div>
  );
};

export default StatCard;