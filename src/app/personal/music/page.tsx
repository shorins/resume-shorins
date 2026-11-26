// src/app/personal/music/page.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import MusicHub from '../../components/MusicHub';
import BubbleBackground from '../../components/BubbleBackground';

export default function PersonalMusicPage() {
  return (
    <div className="relative min-h-screen py-8 md:py-16 overflow-hidden">
      {/* Мягкий анимированный фон */}
      <BubbleBackground />

      <div className="container mx-auto px-6 relative z-10">
        {/* Кнопка назад */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-pink-400 transition-colors group font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Назад на главную</span>
          </Link>
        </motion.div>

        {/* Контент музыкального хаба */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <MusicHub />
        </motion.div>
      </div>
    </div>
  );
}
