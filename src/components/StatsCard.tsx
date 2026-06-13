import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  color?: 'purple' | 'green' | 'yellow';
}

const colorMap = {
  purple: 'text-brand-purple bg-brand-purple/10',
  green: 'text-brand-green bg-brand-green/10',
  yellow: 'text-brand-yellow bg-brand-yellow/10',
};

const glowMap = {
  purple: 'shadow-glow',
  green: 'shadow-glow-green',
  yellow: '',
};

export function StatsCard({ label, value, icon, trend, color = 'purple' }: StatsCardProps) {
  return (
    <div className={cn(
      'bg-surface-700/50 backdrop-blur-sm border border-surface-500/50 rounded-xl p-5 transition-all duration-200 hover:scale-[1.02]',
      glowMap[color]
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {trend && <p className="text-xs text-gray-500 mt-1">{trend}</p>}
        </div>
        <div className={cn('p-2.5 rounded-lg', colorMap[color])}>
          {icon}
        </div>
      </div>
    </div>
  );
}
