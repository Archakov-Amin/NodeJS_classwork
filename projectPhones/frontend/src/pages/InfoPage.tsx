import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Package, ShieldCheck, Building2, PhoneCall, Edit2 } from 'lucide-react';
import axios from 'axios'; // Используем чистый axios для запроса на другой порт
import { useAuthStore } from '../store/authStore';

export default function InfoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  
  const slug = location.pathname.replace('/', '');
  
  const [pageData, setPageData] = useState<{ title: string; content: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const defaultPages: Record<string, { title: string, icon: any, content: string }> = {
    delivery: { title: 'Доставка и оплата', icon: <Package className="h-10 w-10 text-blue-500 mb-4" />, content: 'Мы осуществляем доставку по всей России. Сроки доставки по Москве составляют от 1 до 3 часов...' },
    warranty: { title: 'Гарантия и возврат', icon: <ShieldCheck className="h-10 w-10 text-blue-500 mb-4" />, content: 'На все товары предоставляется официальная гарантия от производителя сроком 1 год...' },
    about: { title: 'О компании PhoneStore', icon: <Building2 className="h-10 w-10 text-blue-500 mb-4" />, content: 'PhoneStore — это команда профессионалов, влюбленных в технологии...' },
    contacts: { title: 'Контакты', icon: <PhoneCall className="h-10 w-10 text-blue-500 mb-4" />, content: 'Единый телефон поддержки: 8 (800) 555-35-35...' },
  };

  useEffect(() => {
    // Обращаемся к нашему новому микросервису на порту 5001
    axios.get(`http://localhost:5001/api/page/${slug}`)
      .then(res => setPageData(res.data))
      .catch(() => setPageData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const fallback = defaultPages[slug] || { title: 'Страница', icon: null, content: 'Информация не найдена.' };

  if (loading) return <div className="text-center py-20 text-zinc-500 animate-pulse">Загрузка...</div>;

  return (
    <div className="animate-fade-in w-full max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 min-h-[60vh]">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-blue-500 transition-colors">
          <ChevronLeft className="h-4 w-4" /> Назад
        </button>
        
        {user?.role === 'admin' && (
          <button onClick={() => navigate(`/admin/page/${slug}`)} className="flex items-center gap-2 bg-blue-500/10 text-blue-500 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-500/20 transition-colors">
            <Edit2 className="h-4 w-4" /> Редактировать
          </button>
        )}
      </div>

      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8 sm:p-12 shadow-sm">
        {fallback.icon}
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-6">
          {pageData?.title || fallback.title}
        </h1>
        <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap">
          {pageData?.content || fallback.content}
        </p>
      </div>
    </div>
  );
}