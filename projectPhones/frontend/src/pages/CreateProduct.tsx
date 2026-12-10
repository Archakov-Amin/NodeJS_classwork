import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

export default function CreateProduct() {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);

  if (!user) return <div className="text-center py-20 text-zinc-500">Необходимо авторизоваться для доступа</div>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    if (files) {
      Array.from(files).forEach(file => formData.append('images', file));
    }

    try {
      await api.post('/product/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Товар успешно опубликован!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data || 'Ошибка при создании');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Новый товар</h1>
        <p className="text-zinc-400 text-sm">Заполните карточку товара, чтобы добавить его в каталог.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Блок 1: Основная информация */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-blue-500 text-xs">1</span>
            Основное
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Бренд</label>
              <input name="brand" placeholder="Например: Apple" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Модель</label>
              <input name="model" placeholder="Например: iPhone 15 Pro" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-zinc-400">Заголовок</label>
              <input name="title" placeholder="Полное название карточки" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-zinc-400">Описание</label>
              <textarea name="description" placeholder="Подробное описание товара..." required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all h-32 resize-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Цена (₽)</label>
              <input name="price" type="number" placeholder="99990" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Количество на складе</label>
              <input name="quantity" type="number" placeholder="10" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
          </div>
        </div>

        {/* Блок 2: Характеристики */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-blue-500 text-xs">2</span>
            Характеристики
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Цвет</label>
              <input name="color" placeholder="Titanium Blue" required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Память</label>
              <select name="storage" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none">
                <option value="">Выберите</option>
                <option value="64GB">64GB</option>
                <option value="128GB">128GB</option>
                <option value="256GB">256GB</option>
                <option value="512GB">512GB</option>
                <option value="1TB">1TB</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">ОС</label>
              <input name="os" placeholder="iOS 17" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Экран</label>
              <input name="screen" placeholder="6.1 OLED" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Камера</label>
              <input name="camera" placeholder="48 MP" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Аккумулятор</label>
              <input name="battery" placeholder="4500 mAh" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Процессор</label>
              <input name="cpu" placeholder="A17 Pro" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">ОЗУ</label>
              <input name="ram" placeholder="8 GB" className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
            </div>
          </div>
        </div>

        {/* Блок 3: Фото */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-blue-500 text-xs">3</span>
            Медиафайлы
          </h2>
          <div className="relative group cursor-pointer border-2 border-dashed border-zinc-700 hover:border-blue-500/50 rounded-2xl p-10 flex flex-col items-center justify-center transition-all bg-[#0a0a0a]">
            <input type="file" multiple accept="image/*" onChange={(e) => setFiles(e.target.files)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
            {files && files.length > 0 ? (
              <>
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mb-3" />
                <p className="text-sm font-medium text-white">Выбрано файлов: {files.length}</p>
              </>
            ) : (
              <>
                <UploadCloud className="h-10 w-10 text-zinc-500 mb-3 group-hover:text-blue-500 transition-colors" />
                <p className="text-sm font-medium text-white mb-1">Нажмите для загрузки</p>
                <p className="text-xs text-zinc-500">PNG, JPG, WEBP до 5MB</p>
              </>
            )}
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full rounded-xl bg-blue-600 py-4 text-base font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? 'Публикация...' : 'Опубликовать товар'}
        </button>
      </form>
    </div>
  );
}