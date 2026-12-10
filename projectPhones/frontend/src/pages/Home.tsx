import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import type { Product } from '../types';
import { SlidersHorizontal, ChevronRight, ShieldCheck, Truck, CreditCard, X } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Стейт для выбранных брендов
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  useEffect(() => {
    api.get('/product')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // 1. Собираем уникальные бренды из загруженных товаров
  const availableBrands = useMemo(() => {
    const brands = products.map(p => p.brand);
    return Array.from(new Set(brands)).filter(Boolean); // Убираем дубликаты
  }, [products]);

  // 2. Логика переключения чекбокса
  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) // Если уже выбран - убираем
        : [...prev, brand]              // Если нет - добавляем
    );
  };

  // 3. Фильтруем товары перед выводом
  const filteredProducts = useMemo(() => {
    if (selectedBrands.length === 0) return products; // Если ничего не выбрано, показываем все
    return products.filter(product => selectedBrands.includes(product.brand));
  }, [products, selectedBrands]);

  return (
    <div className="animate-fade-in w-full transition-colors flex flex-col">
      
      {/* 1. Баннер на ВСЮ ширину экрана */}
      <div className="relative w-full overflow-hidden bg-zinc-100 dark:bg-gradient-to-br dark:from-[#111] dark:via-[#0a0a0a] dark:to-[#0a0a0a] border-b border-zinc-200 dark:border-zinc-800 px-4 py-16 sm:px-10 lg:px-12 sm:py-20 transition-colors">
        <div className="relative z-10 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-6 border border-blue-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Новинки 2024 уже в наличии
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl mb-6 leading-[1.1]">
              Технологии <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 dark:from-blue-400 dark:to-purple-400">
                нового поколения
              </span>
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg leading-relaxed">
              Откройте для себя последние новинки смартфонов с официальной гарантией и быстрой доставкой по всей стране.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-95">
                Смотреть новинки
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-2"><Truck className="h-5 w-5 text-blue-500" /><span>Доставка за 1 день</span></div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-blue-500" /><span>Гарантия 1 год</span></div>
              <div className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-blue-500" /><span>Рассрочка 0%</span></div>
            </div>
          </div>
          <div className="relative hidden lg:block h-full min-h-[400px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/20 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* 2. Основной контент */}
      <div className="w-full px-4 sm:px-10 lg:px-12 py-8 max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Сайдбар с фильтрами */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">
                  <SlidersHorizontal className="h-4 w-4" /> Категории
                </h3>
                <ul className="space-y-2 text-sm">
                  {['Смартфоны', 'Планшеты', 'Аксессуары', 'Умные часы', 'Аудио'].map((item) => (
                    <li key={item}>
                      <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition-colors">
                        {item} <ChevronRight className="h-4 w-4 opacity-50" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800"></div>
              
              {/* Бренды */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">Бренды</h3>
                  {selectedBrands.length > 0 && (
                    <button 
                      onClick={() => setSelectedBrands([])}
                      className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-medium transition-colors"
                    >
                      <X className="h-3 w-3" /> Сбросить
                    </button>
                  )}
                </div>
                <div className="space-y-3">
                  {availableBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 cursor-pointer hover:text-zinc-900 dark:hover:text-white transition-colors group">
                      <input 
                        type="checkbox" 
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-blue-600 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-zinc-900 cursor-pointer" 
                      />
                      <span className="group-hover:translate-x-1 transition-transform">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Сетка товаров */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Все товары <span className="text-sm font-normal text-zinc-500 ml-2">({filteredProducts.length})</span>
              </h2>
            </div>

            {loading ? (
              // Заглушки загрузки
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="animate-pulse rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 h-[400px]">
                    <div className="h-56 rounded-t-2xl bg-zinc-200 dark:bg-zinc-800"></div>
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2"></div>
                      <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4"></div>
                      <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3 mt-4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              // Если фильтры ничего не нашли
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 py-32 text-center">
                <p className="text-lg font-medium text-zinc-900 dark:text-white mb-2">Ничего не найдено</p>
                <p className="text-zinc-500 mb-6">Попробуйте изменить параметры фильтрации.</p>
                <button onClick={() => setSelectedBrands([])} className="rounded-full bg-zinc-900 dark:bg-white px-6 py-2.5 text-sm font-semibold text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              // Обычная сетка товаров
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <Link 
                    to={`/product/${product._id}`} 
                    key={product._id} 
                    className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-zinc-600 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-[#111]">
                      {product.images && product.images.length > 0 ? (
                        <img src={`http://localhost:5000${product.images[0]}`} alt={product.title} className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-zinc-400 dark:text-zinc-800">Нет фото</div>
                      )}
                      <div className="absolute left-4 top-4 rounded-md bg-zinc-900/90 dark:bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white dark:text-black shadow-sm">
                        В наличии
                      </div>
                    </div>
                    
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">{product.brand}</p>
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white leading-tight mb-2 line-clamp-2">{product.title}</h3>
                      
                      <div className="mt-auto pt-6 flex items-end justify-between">
                        <div>
                          <p className="text-xs text-zinc-500 mb-1">Цена</p>
                          <p className="text-2xl font-bold text-zinc-900 dark:text-white">
                            {product.price.toLocaleString('ru-RU')} ₽
                          </p>
                        </div>
                        <span className="text-sm text-zinc-500">{product.quantity} шт.</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}