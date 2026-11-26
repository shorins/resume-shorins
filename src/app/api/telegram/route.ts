// src/app/api/telegram/route.ts
import { NextResponse } from 'next/server';

interface TelegramPost {
  id: string;
  text: string;
  imageUrl: string;
  date: string;
  humanDate: string;
}

// Временный кэш в оперативной памяти сервера
let cache: {
  posts: TelegramPost[];
  timestamp: number;
} | null = null;

const CACHE_TTL = 15 * 60 * 1000; // 15 минут

export async function GET() {
  const channel = 'shorinss';
  const now = Date.now();

  // Возвращаем из кэша, если он актуален
  if (cache && now - cache.timestamp < CACHE_TTL) {
    return NextResponse.json(cache.posts);
  }

  try {
    const res = await fetch(`https://t.me/s/${channel}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      next: { revalidate: 900 } // Кэширование на уровне Next.js fetch (15 минут)
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch Telegram channel web view: ${res.status}`);
    }

    const html = await res.text();
    const posts: TelegramPost[] = [];
    
    // Разделяем HTML по блокам сообщений
    const parts = html.split('class="tgme_widget_message_wrap');
    
    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      
      // Извлекаем ID поста
      const idMatch = part.match(/data-post="([^"]+)"/);
      const postId = idMatch ? idMatch[1] : `post_${i}`;
      
      // Извлекаем текст поста
      let text = '';
      const textBlockStart = part.indexOf('class="tgme_widget_message_text');
      if (textBlockStart !== -1) {
        const start = part.indexOf('>', textBlockStart) + 1;
        const end = part.indexOf('</div>', start);
        if (end !== -1) {
          // Вырезаем HTML теги, преобразуем <br> в переносы строк
          text = part.substring(start, end)
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/?[^>]+(>|$)/g, "")
            .trim();
        }
      }
      
      // Извлекаем картинку
      let imageUrl = '';
      const photoMatch = part.match(/background-image:url\('([^']+)'\)/);
      if (photoMatch) {
        imageUrl = photoMatch[1];
      }
      
      // Извлекаем дату
      const dateMatch = part.match(/datetime="([^"]+)"/);
      const date = dateMatch ? dateMatch[1] : new Date().toISOString();
      
      const humanDateMatch = part.match(/class="time"[^>]*>([^<]+)</);
      const humanDate = humanDateMatch ? humanDateMatch[1] : 'Недавно';

      if (text || imageUrl) {
        posts.push({
          id: postId,
          text,
          imageUrl,
          date,
          humanDate,
        });
      }
    }

    if (posts.length === 0) {
      throw new Error('Parsed 0 posts from Telegram HTML');
    }

    // Разворачиваем, чтобы новые посты были первыми, и берем последние 6
    const sortedPosts = posts.reverse().slice(0, 6);

    cache = {
      posts: sortedPosts,
      timestamp: now,
    };

    return NextResponse.json(sortedPosts);

  } catch (error) {
    console.error('Error parsing Telegram channel:', error);
    
    // Возвращаем качественные демо-посты при ошибке (для автономного режима или отсутствия сети)
    const fallbackPosts = [
      {
        id: "fallback_1",
        text: "⚡ Запустил свою цифровую лабораторию! \n\nТеперь в моем веб-резюме появился интерактивный Личный раздел. Добавил плеер с любимыми треками и аудиовизуализатором на Web Audio API, а также книжную полку с обзорами прочитанного. Зацените переключатель в шапке сайта 🛸",
        imageUrl: "",
        date: new Date().toISOString(),
        humanDate: "17 июня",
      },
      {
        id: "fallback_2",
        text: "Разбираюсь с оптимизацией инференса моделей. Обучил YOLOv11 на сегментацию сложных объектов, упаковал в FastAPI. \n\nСамое важное при инференсе на CPU — правильно подобрать размер батча и оптимизировать веса через ONNX Runtime. Удалось ускорить обработку кадров почти в 2.5 раза! Скоро выложу подробную статью.",
        imageUrl: "",
        date: new Date(Date.now() - 86400000).toISOString(),
        humanDate: "16 июня",
      },
      {
        id: "fallback_3",
        text: "📖 Рекомендую к прочтению: 'Designing Data-Intensive Applications' Мартина Клеппмана.\n\nЭта книга перевернула мое понимание баз данных. Больше всего понравился разбор систем хранения LSM-Tree (как в RocksDB) по сравнению с классическими B-Tree. Для бэкендеров и ML-инженеров, работающих с большими объемами данных — абсолютный must read.",
        imageUrl: "",
        date: new Date(Date.now() - 172800000).toISOString(),
        humanDate: "15 июня",
      }
    ];
    return NextResponse.json(fallbackPosts);
  }
}
