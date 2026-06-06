import { Menu, Home } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Header({ onMobileMenuOpen }) {
  const { userName } = useUser();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between">
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
      >
        <Menu size={22} />
      </button>

      <div className="flex items-center gap-2 lg:hidden">
        <div className="w-7 h-7 rounded-xl bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-xs">AI</span>
        </div>
        <span className="font-bold text-gray-900">AI Tools</span>
      </div>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/')}
          className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
        >
          <Home size={18} className="text-white" />
        </button>
        <button
          onClick={() => navigate('/profile')}
          className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
        >
          <span className="text-white font-semibold text-sm">
            {userName ? userName.charAt(0).toUpperCase() : 'P'}
          </span>
        </button>
      </div>
    </header>
  );
}
