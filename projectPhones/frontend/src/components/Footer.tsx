import { Link } from 'react-router-dom';
import { Smartphone, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0a0a0a] mt-auto transition-colors">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-10 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Колонка 1: Логотип и описание */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
              <Smartphone className="h-6 w-6 text-blue-500" /> 
              PhoneStore
            </Link>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs">
              Лучший магазин техники. Оригинальные смартфоны, быстрая доставка и официальная гарантия от производителя.
            </p>
          </div>

          {/* Колонка 2: Каталог */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Каталог</h3>
            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Смартфоны</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Планшеты</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Аксессуары</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Умные часы</Link></li>
            </ul>
          </div>

          {/* Колонка 3: Информация */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Покупателям</h3>
            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
              <li><Link to="/delivery" className="hover:text-blue-500 transition-colors">Доставка и оплата</Link></li>
              <li><Link to="/warranty" className="hover:text-blue-500 transition-colors">Гарантия и возврат</Link></li>
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">О компании</Link></li>
              <li><Link to="/contacts" className="hover:text-blue-500 transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Колонка 4: Контакты */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Контакты</h3>
            <ul className="space-y-4 text-sm text-zinc-500 dark:text-zinc-400">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-500" />
                <span>support@phonestore.ru</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                <span>г. Москва, ул. Технологическая, д. 1</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя часть (Копирайт) */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} PhoneStore. Все права защищены.
          </p>
          <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <Link to="#" className="hover:text-blue-500 transition-colors">Политика конфиденциальности</Link>
            <Link to="#" className="hover:text-blue-500 transition-colors">Публичная оферта</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}