import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { Save, ChevronLeft, X, UploadCloud } from 'lucide-react';
import type { Product } from '../types';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  
  // Стейты для работы с картинками
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<FileList | null>(null);

  useEffect(() => {
    api.get(`/product/${id}`)
      .then(res => {
        setProduct(res.data);
        // Загружаем текущие картинки товара в стейт
        setExistingImages(res.data.images || []);
      })
      .catch(() => {
        toast.error('Товар не найден');
        navigate('/');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (!user) return <div className="text-center py-20 text-zinc-500">Необходима авторизация</div>;
  if (loading) return <div className="text-center py-20 text-zinc-500 animate-pulse">Загрузка данных...</div>;
  if (!product) return null;

  // Удаление картинки из локального стейта (физически файл удалится только при сохранении)
  const removeExistingImage = (indexToRemove: number) => {
    setExistingImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget);
    
    // Передаем массив ОСТАВШИХСЯ картинок
    formData.append('existingImages', JSON.stringify(existingImages));

    // Передаем НОВЫЕ файлы
    if (newFiles) {
      Array.from(newFiles).forEach(file => formData.append('images', file));
    }

    try {
      await api.put(`/product/update/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Товар успешно обновлен!');
      navigate(`/product/${id}`);
    } catch (err: any) {
      toast.error(err.response?.data || 'Ошибка при обновлении');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
        <ChevronLeft className="h-4 w-4" /> Назад
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Редактировать товар</h1>
        <p className="text-zinc-400 text-sm">Обновите информацию или измените фотографии.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Блок с фотографиями (НОВЫЙ) */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6">Фотографии</h2>
          
          {/* Сетка текущих фото */}
          {existingImages.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
              {existingImages.map((img, idx) => (
                <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-zinc-700 bg-[#0a0a0a]">
                  <img src={`http://localhost:5000${img}`} alt="Product" className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => removeExistingImage(idx)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                    title="Удалить фото"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Дропзона для новых фото */}
          <div className="relative group cursor-pointer border-2 border-dashed border-zinc-700 hover:border-blue-500/50 rounded-2xl p-8 flex flex-col items-center justify-center transition-all bg-[#0a0a0a]">
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              onChange={(e) => setNewFiles(e.target.files)} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
            />
            <UploadCloud className="h-8 w-8 text-zinc-500 mb-2 group-hover:text-blue-500 transition-colors" />
            <p className="text-sm font-medium text-white mb-1">Нажмите, чтобы добавить новые фото</p>
            <p className="text-xs text-zinc-500">PNG, JPG, WEBP до 5MB</p>
            {newFiles && newFiles.length > 0 && (
              <p className="text-sm font-bold text-emerald-500 mt-2">Выбрано новых файлов: {newFiles.length}</p>
            )}
          </div>
        </div>

        {/* Основное */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6">Основное</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Бренд</label>
              <input name="brand" defaultValue={product.brand} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Модель</label>
              <input name="model" defaultValue={product.model} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-zinc-400">Заголовок</label>
              <input name="title" defaultValue={product.title} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-zinc-400">Описание</label>
              <textarea name="description" defaultValue={product.description} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-32 resize-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Цена (₽)</label>
              <input name="price" type="number" defaultValue={product.price} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Количество</label>
              <input name="quantity" type="number" defaultValue={product.quantity} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Характеристики */}
        <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white mb-6">Характеристики</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Цвет</label>
              <input name="color" defaultValue={product.color} required className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Память</label>
              <select name="storage" defaultValue={product.storage} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none">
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
              <input name="os" defaultValue={product.specs?.os} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Экран</label>
              <input name="screen" defaultValue={product.specs?.screen} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Камера</label>
              <input name="camera" defaultValue={product.specs?.camera} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Аккумулятор</label>
              <input name="battery" defaultValue={product.specs?.battery} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Процессор</label>
              <input name="cpu" defaultValue={product.specs?.cpu} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">ОЗУ</label>
              <input name="ram" defaultValue={product.specs?.ram} className="w-full bg-[#0a0a0a] border border-zinc-800 p-3 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="w-full flex justify-center items-center gap-2 rounded-xl bg-blue-600 py-4 text-base font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] disabled:opacity-50">
          <Save className="h-5 w-5" /> {saving ? 'Сохранение...' : 'Сохранить изменения'}
        </button>
      </form>
    </div>
  );
}