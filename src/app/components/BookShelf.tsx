// src/app/components/BookShelf.tsx
"use client";

import React, { useState } from 'react';
import { booksData, Book } from '../data/booksData';
import { Star, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookShelf = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600 dark:text-slate-700'
        }`}
      />
    ));
  };

  // Компонент-заглушка для обложки (красивый книжный градиент)
  const BookCoverPlaceholder = ({ title, author, id }: { title: string; author: string; id: string }) => {
    // Генерируем детерминированные градиенты на основе ID книги
    const gradients: { [key: string]: string } = {
      "grokking-deep-learning": "from-teal-900 via-emerald-800 to-slate-900 border-teal-500",
      "designing-data-intensive-apps": "from-amber-950 via-red-900 to-stone-900 border-red-500",
      "clean-architecture": "from-blue-950 via-indigo-900 to-slate-900 border-blue-500",
      "thinking-fast-and-slow": "from-purple-950 via-violet-900 to-neutral-900 border-violet-500"
    };

    const gradientClass = gradients[id] || "from-slate-800 to-slate-950 border-slate-700";

    return (
      <div className={`w-full h-full bg-gradient-to-br ${gradientClass} border-r-4 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden rounded-l-md`}>
        {/* Книжный корешок (имитация объема слева) */}
        <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/30 backdrop-blur-[1px] border-r border-white/5"></div>
        
        {/* Декор */}
        <div className="text-right text-[10px] tracking-widest text-white/40 uppercase font-mono pl-3">
          Shorins Read
        </div>

        <div className="pl-3 py-4 flex-grow flex flex-col justify-center">
          <BookOpen className="w-8 h-8 text-white/20 mb-2" />
          <h4 className="text-white font-extrabold text-sm sm:text-base leading-tight tracking-tight text-shadow drop-shadow-md">
            {title}
          </h4>
          <p className="text-white/60 text-xs mt-1 font-medium italic">
            {author}
          </p>
        </div>

        <div className="pl-3 text-[9px] font-mono text-white/30 border-t border-white/10 pt-2">
          ML & SYSTEM DESIGN
        </div>
      </div>
    );
  };

  return (
    <section id="books" className="py-4 relative overflow-hidden">
      {/* Мягкое неоновое свечение на фоне */}
      <div className="neon-glow-bg bg-purple-600 top-20 right-[-100px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="section-title mb-8">Книжная полка</h2>
        <p className="max-w-3xl text-slate-400 mb-12 text-lg leading-relaxed">
          Я считаю, что инженер должен развиваться разносторонне. Здесь я делюсь книгами, которые оказали наибольшее влияние на моё техническое мышление, архитектурный подход и навыки управления проектами.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {booksData.map((book: Book) => {
            const isExpanded = expandedId === book.id;

            return (
              <div 
                key={book.id} 
                className="card p-6 flex flex-col h-full border border-white/5 bg-slate-900/40 backdrop-blur-md rounded-xl hover:border-purple-500/30 transition-all duration-300"
              >
                <div className="flex gap-6 items-start">
                  {/* Обложка книги с 3D эффектом наклона */}
                  <div className="book-container w-28 sm:w-32 h-40 sm:h-48 shrink-0 relative">
                    <div className="book-cover-3d w-full h-full origin-left">
                      <BookCoverPlaceholder title={book.title} author={book.author} id={book.id} />
                    </div>
                  </div>

                  {/* Описание книги */}
                  <div className="flex-grow">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {book.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 text-[10px] font-semibold uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {book.author}
                    </p>

                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-xs text-slate-500">Оценка:</span>
                      <div className="flex">
                        {renderStars(book.rating)}
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-2 font-mono">
                      Прочитано: {book.finishedDate}
                    </p>
                  </div>
                </div>

                <div className="flex-grow" />

                {/* Кнопка спойлера (Почему понравилась) */}
                <button
                  onClick={() => toggleExpand(book.id)}
                  className="w-full text-left mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-purple-400 hover:text-purple-300 font-semibold text-sm transition-colors duration-200"
                >
                  <span>{isExpanded ? 'Скрыть рецензию' : 'Почему понравилась и чему научила?'}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {/* Выдвижная рецензия через Framer Motion */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed bg-slate-950/45 p-4 rounded-lg border border-white/5">
                        {book.thoughts}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BookShelf;
