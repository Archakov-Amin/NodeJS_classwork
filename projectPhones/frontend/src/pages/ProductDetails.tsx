import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import type { Product } from '../types';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { ChevronRight, ShieldCheck, Truck, RotateCcw, Trash2 } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/product/${id}`).then(res => {
      setProduct(res.data);
      if (res.data.images && res.data.images.length > 0) {
        setActiveImage(res.data.images[0]);
      }
    }).catch(() => toast.error('Товар не найден'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Удалить этот товар безвозвратно?')) return;
    try {
      await api.delete(`/product/delete/${id}`);
      toast.success('Товар удален');
      navigate('/');
    } catch (err) {
      toast.error('Ошибка при удалении');
    }
  };

  if (!product) return <div className="flex h-96 items-center justify-center text-zinc-500 animate-pulse">Загрузка...</div>;

  const canEdit = user && (user.role === 'admin' || user.id === product.author?.id);

  return (
    <div className="animate-fade-in w-full px-4 sm:px-8 py-6 transition-colors">
      
      {/* Хлебные крошки (уменьшили отступ снизу) */}
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-blue-500 transition-colors">Главная</button>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-900 dark:text-zinc-300">{product.title}</span>
      </nav>

      {/* items-start прижимает обе колонки к верху */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-start">
        
        {/* Левая колонка: Галерея (Используем Grid для точного выравнивания) */}
        <div className="lg:col-span-7 w-full grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 items-start">
          
          {/* Миниатюры (слева) */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible no-scrollbar shrink-0 md:max-h-[500px]">
            {product.images && product.images.length > 0 ? (
              product.images.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-20 shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    activeImage === img ? 'border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <img src={`http://localhost:5000${img}`} alt={`Thumb ${idx}`} className="h-full w-full object-cover bg-white dark:bg-[#0a0a0a]" />
                </div>
              ))
            ) : (
              <div className="h-20 w-20 shrink-0 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-[10px] text-zinc-500">Нет</div>
            )}
          </div>

          {/* Главное большое фото (справа от миниатюр) */}
          <div className="w-full aspect-square rounded-3xl overflow-hidden relative flex items-center justify-center p-4">
            {activeImage ? (
              <img src={`http://localhost:5000${activeImage}`} alt={product.title} className="w-full h-full object-contain" />
            ) : (
              <span className="text-zinc-500">Нет фото</span>
            )}
          </div>
        </div>

        {/* Правая колонка: Информация */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-6">
            <p className="text-sm font-bold text-blue-500 tracking-wider uppercase mb-2">{product.brand}</p>
            {/* Заголовок теперь на одном уровне с верхом большой картинки */}
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight mb-2 transition-colors">{product.title}</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Модель: {product.model}</p>
          </div>

          {/* Блок цены */}
          <div className="rounded-3xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 p-6 mb-8 shadow-sm dark:backdrop-blur-sm transition-colors">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-4xl font-extrabold text-zinc-900 dark:text-white">{product.price.toLocaleString('ru-RU')} ₽</p>
                <p className="text-sm text-emerald-600 dark:text-emerald-500 mt-1 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  В наличии ({product.quantity} шт.)
                </p>
              </div>
            </div>
            
            <button className="w-full rounded-xl bg-blue-600 py-4 text-base font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] active:scale-[0.98]">
              Добавить в корзину
            </button>
          </div>

          {/* Характеристики */}
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Характеристики</h2>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-colors">
              {[
                { label: 'Цвет', value: product.color },
                { label: 'Встроенная память', value: product.storage },
                { label: 'Экран', value: product.specs?.screen },
                { label: 'Процессор', value: product.specs?.cpu },
                { label: 'ОЗУ', value: product.specs?.ram },
                { label: 'Камера', value: product.specs?.camera },
                { label: 'ОС', value: product.specs?.os },
              ].map((spec, idx) => (
                <div key={idx} className={`flex justify-between p-3 text-sm ${idx % 2 === 0 ? 'bg-zinc-50 dark:bg-zinc-900/30' : 'bg-transparent'} border-b border-zinc-200 dark:border-zinc-800/50 last:border-0`}>
                  <span className="text-zinc-500">{spec.label}</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">{spec.value || '—'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Описание */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Описание</h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap">{product.description}</p>
          </div>

          {/* Кнопки управления */}
          {canEdit && (
            <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
              <button 
                onClick={() => navigate(`/product/edit/${product._id}`)} 
                className="flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Редактировать
              </button>

              <button onClick={handleDelete} className="flex items-center gap-2 rounded-xl bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-600 dark:text-red-500 hover:bg-red-500/20 transition-colors">
                <Trash2 className="h-4 w-4" /> Удалить
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}