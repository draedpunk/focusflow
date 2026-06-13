import { Menu, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-900/80 backdrop-blur-md border-b border-surface-600/30">
      <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 h-16">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-surface-700 text-gray-400 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-surface-700 text-gray-400 hover:text-white transition-colors relative">
            <Bell size={18} />
          </button>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-700 text-gray-400 hover:text-red-400 transition-colors text-sm"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>
    </header>
  );
}
