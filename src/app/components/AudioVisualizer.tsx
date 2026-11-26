// src/app/components/AudioVisualizer.tsx
"use client";

import React, { useRef, useEffect } from 'react';

interface AudioVisualizerProps {
  analyser: AnalyserNode | null;
  isPlaying: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ analyser, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const bufferLength = analyser ? analyser.frequencyBinCount : 32;
    const dataArray = new Uint8Array(bufferLength);

    // Функция для отрисовки красивой симуляции волн, если звук на паузе или Web Audio заблокирован
    const drawSimulation = (width: number, height: number) => {
      ctx.clearRect(0, 0, width, height);

      const time = Date.now() * 0.003;
      const barCount = 40;
      const barWidth = width / barCount;

      const rootStyle = getComputedStyle(document.documentElement);
      const color1 = rootStyle.getPropertyValue('--vibrant-1').trim() || '#a855f7';
      const color2 = rootStyle.getPropertyValue('--vibrant-2').trim() || '#ec4899';

      for (let i = 0; i < barCount; i++) {
        const x = i * barWidth + barWidth / 2;
        // Генерируем синусоидальную волну
        const amplitude = isPlaying ? (Math.sin(time + i * 0.25) * 16 + Math.cos(time * 0.6 - i * 0.1) * 8 + 24) : 4;
        const yOffset = Math.sin(time + i * 0.05) * 2;
        const barHeight = Math.max(3, amplitude);

        const gradient = ctx.createLinearGradient(x, height / 2 - barHeight / 2, x, height / 2 + barHeight / 2);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);

        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        const rx = x - 2;
        const ry = height / 2 - barHeight / 2 + yOffset;
        const rw = 4;
        const rh = barHeight;
        
        if (ctx.roundRect) {
          ctx.roundRect(rx, ry, rw, rh, 2);
        } else {
          ctx.rect(rx, ry, rw, rh);
        }
        ctx.fill();
      }
    };

    // Основная функция отрисовки реального аудио-спектра
    const drawRealtimeSpectrum = (width: number, height: number) => {
      if (!analyser) return;
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, width, height);

      const barCount = 40;
      const barWidth = width / barCount;

      const rootStyle = getComputedStyle(document.documentElement);
      const color1 = rootStyle.getPropertyValue('--vibrant-1').trim() || '#a855f7';
      const color2 = rootStyle.getPropertyValue('--vibrant-2').trim() || '#ec4899';
      
      for (let i = 0; i < barCount; i++) {
        // Логарифмический выбор частот
        const dataIndex = Math.min(
          Math.floor(Math.pow(i / barCount, 1.4) * bufferLength),
          bufferLength - 1
        );
        
        const value = dataArray[dataIndex];
        const percent = value / 255;
        const barHeight = Math.max(3, percent * height * 0.9);
        const x = i * barWidth + barWidth / 2;

        const gradient = ctx.createLinearGradient(x, height / 2 - barHeight / 2, x, height / 2 + barHeight / 2);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(0.5, color2);
        gradient.addColorStop(1, color1);

        ctx.fillStyle = gradient;

        const rx = x - 2;
        const ry = height / 2 - barHeight / 2;
        const rw = 4;
        const rh = barHeight;

        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(rx, ry, rw, rh, 2);
        } else {
          ctx.rect(rx, ry, rw, rh);
        }
        ctx.fill();

        // Дополнительное неоновое свечение для пиков
        if (percent > 0.6) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = color1;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(rx, ry, rw, rh, 2);
          } else {
            ctx.rect(rx, ry, rw, rh);
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    };

    const render = () => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      if (analyser && isPlaying) {
        drawRealtimeSpectrum(width, height);
      } else {
        drawSimulation(width, height);
      }

      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analyser, isPlaying]);

  return (
    <div className="w-full h-12 bg-slate-950/20 rounded-lg overflow-hidden border border-white/5 relative">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default AudioVisualizer;
