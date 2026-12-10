import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { Save, Shield, User as UserIcon, Mail, Lock } from 'lucide-react';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Внимание: бэкенд должен ожидать PUT /user/changemy 
      // (убедитесь, что в userRoutes.js вы поменяли get на put)
      const { data } = await api.put('/user/changemy', { 
        firstName, 
        lastName, 
        email, 
        password: password.trim() ? password : undefined 
      });
      
      updateUser(data.user);
      toast.success('Профиль успешно обновлен!');
      setPassword(''); // Очищаем поле пароля после успешного сохранения
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Ошибка при обновлении профиля');
    } finally {
      setLoading(false);
    }
  };

  // Берем первые буквы имени и фамилии для аватара-заглушки
  const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();

  return (
    <div className="animate-fade-in mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Настройки профиля</h1>
        <p className="text-zinc-400 text-sm">Управляйте своими личными данными и безопасностью аккаунта.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl shadow-2xl">
        
        {/* Шапка профиля с аватаром */}
        <div className="border-b border-zinc-800 bg-[#0a0a0a]/50 p-8 flex items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-bold text-white shadow-lg border-4 border-[#0a0a0a]">
            {user.avatar ? (
              <img src={user.avatar} alt="Avatar" className="h-full w-full rounded-full object-cover" />
            ) : (
              initials
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{user.firstName} {user.lastName}</h2>
            <div className="mt-2 flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                user.role === 'admin' 
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                  : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              }`}>
                <Shield className="h-3 w-3" />
                {user.role === 'admin' ? 'Администратор' : 'Пользователь'}
              </span>
            </div>
          </div>
        </div>

        {/* Форма редактирования */}
        <form onSubmit={handleUpdate} className="p-8 space-y-8">
          
          {/* Блок личной информации */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <UserIcon className="h-5 w-5 text-zinc-500" /> Личная информация
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Имя</label>
                <input 
                  value={firstName} 
                  onChange={e => setFirstName(e.target.value)} 
                  placeholder="Ваше имя" 
                  className="w-full bg-[#0a0a0a] border border-zinc-800 p-3.5 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Фамилия</label>
                <input 
                  value={lastName} 
                  onChange={e => setLastName(e.target.value)} 
                  placeholder="Ваша фамилия" 
                  className="w-full bg-[#0a0a0a] border border-zinc-800 p-3.5 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                  required
                />
              </div>
            </div>
          </div>

          {/* Блок контактов */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Mail className="h-5 w-5 text-zinc-500" /> Контактные данные
            </h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Email адрес</label>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="name@example.com" 
                className="w-full bg-[#0a0a0a] border border-zinc-800 p-3.5 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                required
              />
            </div>
          </div>

          <div className="h-px w-full bg-zinc-800"></div>

          {/* Блок безопасности */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5 text-zinc-500" /> Безопасность
            </h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 flex items-center justify-between">
                Новый пароль
                <span className="text-xs font-normal text-zinc-500">Оставьте пустым, если не хотите менять</span>
              </label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="w-full bg-[#0a0a0a] border border-zinc-800 p-3.5 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                minLength={6}
              />
            </div>
          </div>

          {/* Кнопка сохранения */}
          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto px-8 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                'Сохранение...'
              ) : (
                <>
                  <Save className="h-4 w-4" /> Сохранить изменения
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}