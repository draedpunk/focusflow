import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ListTodo, Clock, X, Zap } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard', icon: ListTodo, label: 'Tarefas' },
  { to: '/dashboard', icon: Clock, label: 'Tempo' },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user } = useAuth();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside className={cn(
        'fixed top-0 left-0 z-50 h-full w-64 bg-surface-800/95 backdrop-blur-md border-r border-surface-600/50 transition-transform duration-300 lg:translate-x-0',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between p-6 border-b border-surface-600/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-brand-purple/20 rounded-lg">
              <Zap size={22} className="text-brand-purple" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">FocusFlow</span>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 rounded-lg hover:bg-surface-600 text-gray-400">
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-brand-purple/15 text-brand-purple'
                  : 'text-gray-400 hover:bg-surface-700 hover:text-white'
              )}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-surface-600/50">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple text-sm font-semibold">
              {user?.email?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <div className="truncate">
              <p className="text-sm text-white truncate">{user?.email ?? ''}</p>
              <p className="text-xs text-gray-500">Plano Free</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
