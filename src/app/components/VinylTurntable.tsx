// src/app/components/VinylTurntable.tsx
"use client";

import React, { useState, useRef, useEffect } from 'react';

interface VinylTurntableProps {
  coverUrl: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  analyser: AnalyserNode | null;
}

const VinylTurntable: React.FC<VinylTurntableProps> = ({
  coverUrl,
  isPlaying,
  currentTime,
  duration,
  onSeek,
  analyser,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [rotation, setRotation] = useState(0);
  const isDragging = useRef(false);
  const startAngle = useRef(0);
  const startRotation = useRef(0);
  const startAudioTime = useRef(0);
  const lastRotation = useRef(0);
  
  const animationRef = useRef<number | null>(null);

  // Кадр анимации вращения винила (когда проигрывается трек и его не тащат)
  useEffect(() => {
    const updateRotation = () => {
      if (isPlaying && !isDragging.current) {
        setRotation((prev) => (prev + 0.8) % 360); // Скорость вращения ~33 RPM
      }
      animationRef.current = requestAnimationFrame(updateRotation);
    };

    animationRef.current = requestAnimationFrame(updateRotation);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  // Круговой Canvas Эквалайзер вокруг пластинки
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visAnimRef: number;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const bufferLength = analyser ? analyser.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      visAnimRef = requestAnimationFrame(draw);
      
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      
      ctx.clearRect(0, 0, width, height);

      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Симуляция мягких волн при паузе или отсутствии аудио-контекста
        const time = Date.now() * 0.002;
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = isPlaying 
            ? Math.sin(time + i * 0.1) * 30 + 40 
            : Math.max(0, Math.sin(time + i * 0.2) * 5 + 5);
        }
      }

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = 115; // Чуть больше радиуса винила (который w-56 = 112px)
      
      // Читаем цвета из CSS-переменных (заданных через ColorExtractor)
      const rootStyle = getComputedStyle(document.documentElement);
      const color1 = rootStyle.getPropertyValue('--vibrant-1').trim() || '#a855f7';
      const color2 = rootStyle.getPropertyValue('--vibrant-2').trim() || '#ec4899';

      const barCount = 72;
      const angleStep = (Math.PI * 2) / barCount;

      for (let i = 0; i < barCount; i++) {
        const angle = i * angleStep + (rotation * Math.PI) / 180;
        
        // Масштабируем спектр: берем басы и средние частоты
        const dataIndex = Math.floor((i / barCount) * (bufferLength * 0.7));
        const value = dataArray[dataIndex];
        const percent = value / 255;
        const barHeight = isPlaying ? Math.max(2, percent * 45) : 1;

        // Координаты начала и конца линии волны
        const x1 = centerX + Math.cos(angle) * baseRadius;
        const y1 = centerY + Math.sin(angle) * baseRadius;
        const x2 = centerX + Math.cos(angle) * (baseRadius + barHeight);
        const y2 = centerY + Math.sin(angle) * (baseRadius + barHeight);

        // Рисуем светящуюся полосу
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        
        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = isPlaying ? 3.5 : 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Добавляем эффект неонового ореола под басы
        if (percent > 0.5 && isPlaying) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = color1;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(visAnimRef);
      window.removeEventListener('resize', resize);
    };
  }, [analyser, isPlaying, rotation]);

  // Обработка Drag-to-Seek на виниле
  const handleStart = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    isDragging.current = true;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Вычисляем угол клика в радианах
    const angle = Math.atan2(clientY - centerY, clientX - centerX);
    startAngle.current = angle;
    startRotation.current = rotation;
    startAudioTime.current = currentTime;
    lastRotation.current = rotation;
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging.current || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(clientY - centerY, clientX - centerX);
    const delta = angle - startAngle.current;
    
    // Переводим радианы в градусы
    const deltaDeg = delta * (180 / Math.PI);
    
    // Корректируем прокрутку через 180 градусов
    const newRotation = (startRotation.current + deltaDeg) % 360;
    setRotation(newRotation);

    // Расчет Seek: 1 оборот (360 градусов) = 10 секунд трека
    const diff = newRotation - lastRotation.current;
    
    // Исправляем скачки при сбросе угла 360 -> 0
    let adjustedDiff = diff;
    if (diff > 180) adjustedDiff -= 360;
    if (diff < -180) adjustedDiff += 360;
    
    const timeDelta = (adjustedDiff / 360) * 12; // 12 секунд за оборот
    let newTime = currentTime + timeDelta;
    if (newTime < 0) newTime = 0;
    if (newTime > duration) newTime = duration;
    
    lastRotation.current = newRotation;
    if (duration > 0) {
      onSeek(newTime);
    }
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  // Вычисление угла тонарма (иглы)
  // В покое: -15 градусов. В начале трека: 12 градусов. В конце: 30 градусов.
  let armAngle = -15;
  if (isPlaying || currentTime > 0) {
    const progress = duration > 0 ? currentTime / duration : 0;
    armAngle = 10 + progress * 20; // Игла плавно сдвигается к центру диска
  }

  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto select-none flex items-center justify-center">
      
      {/* Canvas визуализатор (ореол за пластинкой) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Проигрыватель винила */}
      <div 
        ref={containerRef}
        className="relative w-56 h-56 rounded-full shadow-2xl flex items-center justify-center cursor-grab active:cursor-grabbing z-10"
        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => {
          if (e.touches[0]) handleStart(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={handleEnd}
      >
        {/* Виниловый диск */}
        <div 
          className="w-full h-full rounded-full bg-slate-950 border-[5px] border-slate-900 shadow-xl relative flex items-center justify-center overflow-hidden transition-transform duration-75"
          style={{
            transform: `rotate(${rotation}deg)`,
            backgroundImage: 'radial-gradient(circle, #1e293b 8%, #020617 9%, #020617 25%, #1e293b 26%, #020617 35%, #0d1527 50%, #020617 70%, #1e293b 100%)',
          }}
        >
          {/* Канавки (дорожки) */}
          <div className="absolute inset-4 rounded-full border border-white/5 opacity-40" />
          <div className="absolute inset-8 rounded-full border border-white/5 opacity-30" />
          <div className="absolute inset-12 rounded-full border border-white/5 opacity-40" />
          <div className="absolute inset-16 rounded-full border border-white/5 opacity-30" />
          <div className="absolute inset-20 rounded-full border border-white/5 opacity-20" />

          {/* Обложка трека в центре */}
          <div 
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-cover bg-center border-4 border-slate-950 flex items-center justify-center shadow-inner relative"
            style={{ backgroundImage: `url(${coverUrl})` }}
          >
            {/* Центр пластинки с отверстием */}
            <div className="w-4 h-4 rounded-full bg-slate-950 border border-white/20 shadow-md flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>
          </div>
        </div>
      </div>

      {/* Металлический тонарм (звукосниматель) с иглой */}
      <div 
        className="absolute top-4 right-4 w-24 h-36 pointer-events-none z-20 transition-transform duration-700 ease-out origin-[80px_16px]"
        style={{
          transform: `rotate(${armAngle}deg)`,
        }}
      >
        <svg viewBox="0 0 100 150" className="w-full h-full drop-shadow-lg">
          {/* База тонарма */}
          <circle cx="80" cy="16" r="10" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          <circle cx="80" cy="16" r="4" fill="#94a3b8" />
          
          {/* Рычаг тонарма */}
          <path 
            d="M 80 16 C 60 40, 50 80, 40 120" 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          <path 
            d="M 80 16 C 60 40, 50 80, 40 120" 
            fill="none" 
            stroke="#94a3b8" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />

          {/* Головка звукоснимателя (картридж) */}
          <rect x="33" y="118" width="14" height="20" rx="2" transform="rotate(-15 40 120)" fill="#1e293b" />
          <rect x="36" y="122" width="8" height="12" rx="1" transform="rotate(-15 40 120)" fill="#f43f5e" />
          
          {/* Иголка */}
          <path d="M 36 138 L 30 144" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export default VinylTurntable;
