// src/app/components/TelegramBlog.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, AlertCircle, ExternalLink } from 'lucide-react';

interface TelegramPost {
  id: string;
  text: string;
  imageUrl: string;
  date: string;
  humanDate: string;
}

const TelegramBlog = () => {
  const [posts, setPosts] = useState<TelegramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/telegram');
        if (!res.ok) {
          throw new Error('Failed to load posts');
        }
        const data = await res.json();
        setPosts(data);
      } catch (err: unknown) {
        console.error('Error fetching Telegram posts:', err);
        setError('Не удалось загрузить свежие посты. Показаны архивные записи.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section id="blog" className="py-4 relative overflow-hidden">
      {/* Мягкое неоновое свечение на фоне */}
      <div className="neon-glow-bg bg-sky-500 bottom-[-50px] left-[-100px]"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="section-title mb-4">Telegram Блог</h2>
            <p className="max-w-xl text-slate-400 text-lg">
              Мысли вслух о машинном обучении, бэкенд-разработке на Python и проектах. Посты автоматически транслируются из моего Telegram-канала.
            </p>
          </div>
          <a
            href="https://t.me/shorinss"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 transition duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Подписаться @shorinss</span>
          </a>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-t-sky-500 border-sky-200 dark:border-sky-950 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-medium">Синхронизация с Telegram-каналом...</p>
          </div>
        )}

        {!loading && (
          <div className="max-w-4xl mx-auto space-y-8">
            {error && (
              <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-4 rounded-lg flex items-center gap-3 text-sm mb-6">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="relative pl-0 sm:pl-16 space-y-8">
              {/* Вертикальная ось времени (линия) */}
              <div className="hidden sm:block absolute left-6 top-2 bottom-2 w-0.5 bg-slate-800"></div>

              {posts.map((post) => (
                <div key={post.id} className="relative group">
                  {/* Иконка сообщения на оси времени */}
                  <div className="hidden sm:flex absolute left-[-50px] top-4 w-10 h-10 rounded-full bg-slate-900 border border-slate-700 items-center justify-center group-hover:border-sky-500 transition-colors duration-300 z-10">
                    <MessageSquare className="w-4 h-4 text-sky-500" />
                  </div>

                  {/* Баббл сообщения в стиле Telegram */}
                  <div className="card border border-white/5 bg-slate-900/40 backdrop-blur-md rounded-2xl overflow-hidden hover:border-sky-500/20 transition-all duration-300">
                    {/* Шапка баббла */}
                    <div className="bg-slate-900/60 px-6 py-3 border-b border-white/5 flex justify-between items-center text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 font-extrabold flex items-center justify-center text-[10px]">
                          SL
                        </div>
                        <span className="font-bold text-slate-300">Shorins Lab</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>{post.humanDate}</span>
                        <a 
                          href={`https://t.me/${post.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-sky-400 transition-colors"
                          title="Открыть оригинал в Telegram"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Тело баббла */}
                    <div className="p-6">
                      {/* Картинка к посту (если есть) */}
                      {post.imageUrl && (
                        <div className="relative w-full max-h-96 aspect-video mb-4 rounded-lg overflow-hidden border border-white/5">
                          {/* Используем обычный тег img для внешних Telegram ссылок, чтобы не было ошибок CORS/доменов в Next.js Image */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.imageUrl}
                            alt="Telegram Media"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Текст поста */}
                      <p className="text-slate-300 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                        {post.text}
                      </p>
                    </div>

                    {/* Подвал баббла */}
                    <div className="px-6 py-2 bg-slate-950/20 text-right text-[10px] text-slate-600 font-mono">
                      {/* Две галочки "прочитано" в стиле Telegram */}
                      <span className="text-sky-500 mr-1">✓✓</span> read
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TelegramBlog;
