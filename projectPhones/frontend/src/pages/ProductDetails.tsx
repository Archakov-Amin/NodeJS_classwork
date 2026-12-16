import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api/axios';
import type { Product, Review, ReviewReply } from '../types';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { ChevronRight, Trash2, Star, MessageSquare, Send, CornerDownRight } from 'lucide-react';

const socket = io('http://localhost:5000');

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');

  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>('');

  // Стейты для веток ответов
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<string>('');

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

  useEffect(() => {
    if (!id) return;

    const storageKey = `reviews_${id}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch {
        setReviews([]);
      }
    } else {
      setReviews([]);
    }

    const handleIncomingSocket = (msg: any) => {
      if (!msg || msg.productId !== id) return;

      // 1. Новый основной отзыв
      if (msg.type === 'PRODUCT_REVIEW') {
        setReviews((prev) => {
          if (prev.some((r) => r.id === msg.id)) return prev;
          const updated = [...prev, { ...msg, replies: msg.replies || [] }];
          localStorage.setItem(storageKey, JSON.stringify(updated));
          return updated;
        });
      }

      // 2. Новый ответ в ветку конкретного отзыва
      if (msg.type === 'PRODUCT_REPLY') {
        setReviews((prev) => {
          const updated = prev.map((rev) => {
            if (rev.id !== msg.reviewId) return rev;
            const currentReplies = rev.replies || [];
            if (currentReplies.some((rep) => rep.id === msg.id)) return rev;
            return {
              ...rev,
              replies: [...currentReplies, msg],
            };
          });
          localStorage.setItem(storageKey, JSON.stringify(updated));
          return updated;
        });
      }
    };

    socket.on('Отзыв', handleIncomingSocket);

    return () => {
      socket.off('Отзыв', handleIncomingSocket);
    };
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Удалить этот товар безвозвратно?')) return;
    try {
      await api.delete(`/product/delete/${id}`);
      toast.success('Товар удален');
      navigate('/');
    } catch {
      toast.error('Ошибка при удалении');
    }
  };

  // Отправка основного отзыва
  const handleSendReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Войдите в аккаунт, чтобы оставить отзыв');
      return;
    }
    if (!reviewText.trim() || !id) return;

    const newReviewPayload = {
      type: 'PRODUCT_REVIEW',
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      productId: id,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      rating,
      text: reviewText.trim(),
      createdAt: new Date().toISOString(),
      replies: [],
    };

    socket.emit('Отзыв', newReviewPayload);

    setReviewText('');
    setRating(5);
    toast.success('Отзыв опубликован!');
  };

  // Отправка ответа в ветку
  const handleSendReply = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!user) {
      toast.error('Войдите в аккаунт, чтобы ответить');
      return;
    }
    if (!replyText.trim() || !id) return;

    const newReplyPayload: ReviewReply & { type: string; productId: string } = {
      type: 'PRODUCT_REPLY',
      productId: id,
      reviewId,
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      text: replyText.trim(),
      createdAt: new Date().toISOString(),
    };

    socket.emit('Отзыв', newReplyPayload);

    setReplyText('');
    setReplyingTo(null);
    toast.success('Ответ добавлен!');
  };

  if (!product) {
    return (
      <div className="flex h-96 items-center justify-center text-zinc-500 animate-pulse">
        Загрузка...
      </div>
    );
  }

  const canEdit = user && (user.role === 'admin' || user.id === product.author?.id);

  return (
    <div className="animate-fade-in w-full px-4 sm:px-8 py-6 transition-colors">
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-blue-500 transition-colors">
          Главная
        </button>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-900 dark:text-zinc-300">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-start">
        {/* Левая колонка: Галерея */}
        <div className="lg:col-span-7 w-full grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4 items-start">
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible no-scrollbar shrink-0 md:max-h-[500px]">
            {product.images && product.images.length > 0 ? (
              product.images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-20 shrink-0 rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    activeImage === img
                      ? 'border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                      : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <img
                    src={`http://localhost:5000${img}`}
                    alt={`Thumb ${idx}`}
                    className="h-full w-full object-cover bg-white dark:bg-[#0a0a0a]"
                  />
                </div>
              ))
            ) : (
              <div className="h-20 w-20 shrink-0 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-[10px] text-zinc-500">
                Нет
              </div>
            )}
          </div>

          <div className="w-full aspect-square rounded-3xl overflow-hidden relative flex items-center justify-center p-4">
            {activeImage ? (
              <img
                src={`http://localhost:5000${activeImage}`}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-zinc-500">Нет фото</span>
            )}
          </div>
        </div>

        {/* Правая колонка: Информация */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-6">
            <p className="text-sm font-bold text-blue-500 tracking-wider uppercase mb-2">
              {product.brand}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight mb-2 transition-colors">
              {product.title}
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Модель: {product.model}
            </p>
          </div>

          {/* Блок цены */}
          <div className="rounded-3xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 p-6 mb-8 shadow-sm dark:backdrop-blur-sm transition-colors">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-4xl font-extrabold text-zinc-900 dark:text-white">
                  {product.price.toLocaleString('ru-RU')} ₽
                </p>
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
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              Характеристики
            </h2>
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
                <div
                  key={idx}
                  className={`flex justify-between p-3 text-sm ${
                    idx % 2 === 0 ? 'bg-zinc-50 dark:bg-zinc-900/30' : 'bg-transparent'
                  } border-b border-zinc-200 dark:border-zinc-800/50 last:border-0`}
                >
                  <span className="text-zinc-500">{spec.label}</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    {spec.value || '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Описание */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
              Описание
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap">
              {product.description}
            </p>
          </div>

          {/* Вкладка Отзывы с ветками ответов */}
          <div className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                Отзывы
                <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  {reviews.length}
                </span>
              </h2>
            </div>

            {user ? (
              <form
                onSubmit={handleSendReview}
                className="mb-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-500">Ваша оценка:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            star <= rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-300 dark:text-zinc-700'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Поделитесь впечатлениями о товаре..."
                  required
                  rows={3}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0a0a0a] p-3 text-sm text-zinc-900 dark:text-white outline-none focus:border-blue-500 transition-colors resize-none"
                />

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <Send className="h-4 w-4" /> Отправить отзыв
                </button>
              </form>
            ) : (
              <div className="mb-6 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-4 text-center text-sm text-zinc-500">
                <Link to="/login" className="text-blue-500 font-medium hover:underline">
                  Войдите в аккаунт
                </Link>
                , чтобы оставить отзыв о товаре.
              </div>
            )}

            {/* Список отзывов и веток */}
            <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
              {reviews.length === 0 ? (
                <p className="text-sm text-zinc-500 text-center py-6">
                  Пока нет ни одного отзыва. Будьте первым!
                </p>
              ) : (
                [...reviews].reverse().map((rev) => (
                  <div
                    key={rev.id}
                    className="animate-fade-in rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-3"
                  >
                    {/* Шапка основного отзыва */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-500">
                          {rev.user?.firstName?.[0]}
                          {rev.user?.lastName?.[0]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                            {rev.user?.firstName} {rev.user?.lastName}
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            {new Date(rev.createdAt).toLocaleString('ru-RU', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-300 dark:text-zinc-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Текст отзыва */}
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {rev.text}
                    </p>

                    {/* Кнопка "Ответить" */}
                    {user && (
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            if (replyingTo === rev.id) {
                              setReplyingTo(null);
                              setReplyText('');
                            } else {
                              setReplyingTo(rev.id);
                              setReplyText('');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-blue-500 transition-colors"
                        >
                          <CornerDownRight className="h-3.5 w-3.5" />
                          {replyingTo === rev.id ? 'Отмена' : 'Ответить'}
                        </button>
                      </div>
                    )}

                    {/* Форма ответа на конкретный отзыв */}
                    {replyingTo === rev.id && (
                      <form
                        onSubmit={(e) => handleSendReply(e, rev.id)}
                        className="mt-2 pl-4 border-l-2 border-blue-500/40 space-y-2 animate-fade-in"
                      >
                        <textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Ответ для ${rev.user?.firstName}...`}
                          required
                          rows={2}
                          autoFocus
                          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] p-2.5 text-xs text-zinc-900 dark:text-white outline-none focus:border-blue-500 transition-colors resize-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyText('');
                            }}
                            className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                          >
                            Отмена
                          </button>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
                          >
                            <Send className="h-3 w-3" /> Отправить
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Вложенная ветка ответов */}
                    {rev.replies && rev.replies.length > 0 && (
                      <div className="mt-3 pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-2.5">
                        {rev.replies.map((reply) => (
                          <div
                            key={reply.id}
                            className="rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200/70 dark:border-zinc-800/80 p-3 space-y-1.5"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/10 text-[10px] font-bold text-blue-500">
                                  {reply.user?.firstName?.[0]}
                                  {reply.user?.lastName?.[0]}
                                </div>
                                <span className="text-xs font-semibold text-zinc-900 dark:text-white">
                                  {reply.user?.firstName} {reply.user?.lastName}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-400">
                                {new Date(reply.createdAt).toLocaleString('ru-RU', {
                                  day: '2-digit',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                              {reply.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Кнопки управления товаром */}
          {canEdit && (
            <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
              <button
                onClick={() => navigate(`/product/edit/${product._id}`)}
                className="flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Редактировать
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-xl bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-600 dark:text-red-500 hover:bg-red-500/20 transition-colors"
              >
                <Trash2 className="h-4 w-4" /> Удалить
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}