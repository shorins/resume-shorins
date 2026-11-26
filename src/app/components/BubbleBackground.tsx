// src/app/components/BubbleBackground.tsx
"use client";

import React, { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  targetRadius: number;
}

const BubbleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Цветные палитры для пузырей (фиолетовый, индиго, бирюзовый, розовый)
    const colors = [
      'rgba(147, 51, 234, 0.12)', // Purple
      'rgba(79, 70, 229, 0.12)',  // Indigo
      'rgba(6, 182, 212, 0.10)',  // Cyan
      'rgba(236, 72, 153, 0.08)', // Pink
    ];

    const bubbles: Bubble[] = [];
    const numBubbles = Math.min(12, Math.max(6, Math.floor((width * height) / 150000)));

    // Инициализация пузырей
    for (let i = 0; i < numBubbles; i++) {
      const radius = Math.random() * 120 + 100; // Большие мягкие круги
      bubbles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4, // Медленный дрейф
        vy: (Math.random() - 0.5) * 0.4,
        radius: radius,
        targetRadius: radius,
        color: colors[i % colors.length],
      });
    }

    // Отслеживание мыши
    const mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    // Главный цикл анимации
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Рисуем и обновляем каждый пузырь
      bubbles.forEach((bubble) => {
        // Движение
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;

        // Взаимодействие с мыслью (отталкивание)
        const dx = bubble.x - mouse.x;
        const dy = bubble.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const forceRadius = 250; // Радиус влияния мыши

        if (distance < forceRadius) {
          const force = (forceRadius - distance) / forceRadius;
          const angle = Math.atan2(dy, dx);
          
          // Мягко толкаем пузырь в противоположную от мыши сторону
          bubble.x += Math.cos(angle) * force * 1.5;
          bubble.y += Math.sin(angle) * force * 1.5;
          
          // Слегка увеличиваем размер при наведении мыши
          bubble.targetRadius = bubble.radius * 1.15;
        } else {
          bubble.targetRadius = bubble.radius;
        }

        // Плавный зум пузыря
        const radiusDiff = bubble.targetRadius - bubble.radius;
        if (Math.abs(radiusDiff) > 0.1) {
          bubble.radius += radiusDiff * 0.05;
        }

        // Отскок от краев экрана
        if (bubble.x - bubble.radius < 0) {
          bubble.x = bubble.radius;
          bubble.vx *= -1;
        } else if (bubble.x + bubble.radius > width) {
          bubble.x = width - bubble.radius;
          bubble.vx *= -1;
        }

        if (bubble.y - bubble.radius < 0) {
          bubble.y = bubble.radius;
          bubble.vy *= -1;
        } else if (bubble.y + bubble.radius > height) {
          bubble.y = height - bubble.radius;
          bubble.vy *= -1;
        }

        // Отрисовка пузыря с мягким радиальным градиентом
        const gradient = ctx.createRadialGradient(
          bubble.x,
          bubble.y,
          0,
          bubble.x,
          bubble.y,
          bubble.radius
        );

        gradient.addColorStop(0, bubble.color);
        gradient.addColorStop(0.5, bubble.color.replace('0.12', '0.04').replace('0.10', '0.03').replace('0.08', '0.02'));
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 bg-slate-950"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default BubbleBackground;
