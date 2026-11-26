// src/app/components/PersonalDashboard.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import { Send, BookOpen, Music, ArrowRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import BubbleBackground from './BubbleBackground';

const PersonalDashboard = () => {
  // Анимация контейнера для карточек
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Анимация для каждой карточки
  const cardVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <div className="relative min-h-[80vh] flex flex-col justify-center items-center py-12 px-6 overflow-hidden select-none">
      {/* Мягкий анимированный фон из пузырей */}
      <BubbleBackground />

      <div className="relative z-10 max-w-5xl w-full text-center space-y-12">
        {/* Заголовок дашборда */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-widest">
            Shorins Digital Playground
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-sky-400 leading-tight">
            Добро пожаловать в Личную Вселенную
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg">
            Здесь я делюсь своими мыслями, прочитанными книгами и любимыми треками. Выберите интересующий вас раздел ниже:
          </p>
        </motion.div>

        {/* Сетка интерактивных карточек */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-8"
        >
          {/* КАРТОЧКА: Блог */}
          <Link href="/personal/blog" className="group h-full">
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                borderColor: 'rgba(14, 165, 233, 0.4)',
                boxShadow: '0 20px 40px -15px rgba(14, 165, 233, 0.15)'
              }}
              className="h-full flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-xl relative overflow-hidden transition-all duration-300"
            >
              {/* Свечение на фоне */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all duration-300" />
              
              <div className="space-y-6 text-left relative z-10">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Send className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                    Telegram Блог
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    Заметки о разработке, искусственном интеллекте и карьере. Трансляция постов из Telegram-канала.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sky-400 font-bold text-sm mt-8 relative z-10">
                <span>Читать посты</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          </Link>

          {/* КАРТОЧКА: Книжная полка */}
          <Link href="/personal/books" className="group h-full">
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                borderColor: 'rgba(168, 85, 247, 0.4)',
                boxShadow: '0 20px 40px -15px rgba(168, 85, 247, 0.15)'
              }}
              className="h-full flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-xl relative overflow-hidden transition-all duration-300"
            >
              {/* Свечение на фоне */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-300" />
              
              <div className="space-y-6 text-left relative z-10">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    Книжная Полка
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    Рецензии на книги по системному дизайну, архитектуре ПО и ML, которые сформировали моё мышление.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm mt-8 relative z-10">
                <span>Открыть полку</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          </Link>

          {/* КАРТОЧКА: Музыкальный хаб */}
          <Link href="/personal/music" className="group h-full">
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                borderColor: 'rgba(236, 72, 153, 0.4)',
                boxShadow: '0 20px 40px -15px rgba(236, 72, 153, 0.15)'
              }}
              className="h-full flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-xl relative overflow-hidden transition-all duration-300"
            >
              {/* Свечение на фоне */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-all duration-300" />
              
              <div className="space-y-6 text-left relative z-10">
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors">
                    Музыкальный Хаб
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    Любимые треки для фокуса во время написания кода. Встроенный плеер и аудиовизуализатор.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-pink-400 font-bold text-sm mt-8 relative z-10">
                <span>Слушать треки</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default PersonalDashboard;
