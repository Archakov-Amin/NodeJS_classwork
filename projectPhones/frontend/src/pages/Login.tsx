import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react'; // Импортируем иконки

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Стейт для пароля
  const setAuth = useAuthStore(state => state.setAuth);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/user/login', { email, password });
      setAuth(data.user, data.token);
      toast.success('С возвращением!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Ошибка входа');
    }
  };

  return (
    <div className="animate-fade-in relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-purple-600/20 blur-[100px]"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 p-8 sm:p-10 backdrop-blur-xl shadow-2xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Вход</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Введите данные для доступа к аккаунту</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Email</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full bg-zinc-50 dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 p-3.5 rounded-xl text-zinc-900 dark:text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Пароль</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                className="w-full bg-zinc-50 dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 p-3.5 rounded-xl text-zinc-900 dark:text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all pr-12" 
                required 
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <button type="submit" className="w-full mt-2 rounded-xl bg-blue-600 p-4 font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-[0.98]">
            Войти в систему
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Нет аккаунта? <Link to="/register" className="font-medium text-blue-500 hover:underline">Создать</Link>
        </p>
      </div>
    </div>
  );
}