import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface CardProps {
  className?: string;
  children: ReactNode;
  glow?: 'purple' | 'green';
}

export function Card({ className, children, glow }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface-700/50 backdrop-blur-sm border border-surface-500/50 rounded-xl p-6 transition-all duration-200',
        glow === 'purple' && 'shadow-glow border-brand-purple/20',
        glow === 'green' && 'shadow-glow-green border-brand-green/20',
        className
      )}
    >
      {children}
    </div>
  );
}
