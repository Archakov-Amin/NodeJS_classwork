import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LogOut, PlusCircle, User as UserIcon, Smartphone, Settings } from 'lucide-react';
import SettingsModal from './SettingsModal';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation(); // Для подсветки активной ссылки
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Каталог', path: '/' },
    { name: 'Доставка', path: '/delivery' },
    { name: 'Гарантия', path: '/warranty' },
    { name: 'Контакты', path: '/contacts' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-white/5 bg-white/80 dark:bg-black/60 backdrop-blur-xl transition-colors">
        <div className="flex h-16 w-full items-center justify-between px-4 sm:px-10 lg:px-12">
          
          {/* Логотип и Навигация */}
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-white hover:text-blue-500 transition-colors">
              <Smartphone className="h-6 w-6 text-blue-500" /> 
              PhoneStore
            </Link>
            
            {/* Ссылки (скрыты на мобилках) */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.path 
                      ? 'text-blue-500' 
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Правая часть (Настройки, Профиль) */}
          <div className="flex items-center gap-5 sm:gap-6">
            <button onClick={() => setIsSettingsOpen(true)} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors" title="Настройки">
              <Settings className="h-5 w-5" />
            </button>
            <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-800"></div>

            {user ? (
              <>
                <Link to="/create" className="hidden sm:flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <PlusCircle className="h-4 w-4" /> Добавить
                </Link>
                <div className="hidden sm:block h-4 w-px bg-zinc-300 dark:bg-zinc-800"></div>
                <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700">
                    <UserIcon className="h-4 w-4" />
                  </div>
                  <span className="hidden sm:block">{user.firstName}</span>
                </Link>
                <button onClick={handleLogout} className="group flex items-center text-red-500/70 hover:text-red-500 transition-colors">
                  <LogOut className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">Войти</Link>
                <Link to="/register" className="rounded-full bg-zinc-900 dark:bg-white px-5 py-2 text-sm font-semibold text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                  Регистрация
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} />}
    </>
  );
}