// src/app/components/ColorExtractor.ts

export const extractDominantColors = (imageUrl: string): Promise<string[]> => {
  return new Promise((resolve) => {
    // Если серверный рендеринг, отдаем дефолтные неоновые цвета
    if (typeof window === 'undefined') {
      resolve(['#a855f7', '#ec4899', '#6366f1']);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(['#a855f7', '#ec4899', '#6366f1']);
          return;
        }

        // Рисуем миниатюру 8x8 для усреднения и группировки палитры
        canvas.width = 8;
        canvas.height = 8;
        ctx.drawImage(img, 0, 0, 8, 8);
        
        const imageData = ctx.getImageData(0, 0, 8, 8).data;
        const rgbColors: Array<{r: number, g: number, b: number}> = [];
        
        for (let i = 0; i < imageData.length; i += 4) {
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          const a = imageData[i + 3];
          
          if (a < 200) continue;
          
          const maxVal = Math.max(r, g, b);
          const minVal = Math.min(r, g, b);
          const saturation = maxVal - minVal;
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          
          // Пропускаем совсем тусклые серые/черные пиксели
          if (saturation < 15 && luminance < 30) continue;
          
          // Искусственно повышаем яркость темных цветных пикселей для неонового свечения
          let r_boost = r;
          let g_boost = g;
          let b_boost = b;
          
          if (luminance < 100 && maxVal > 0) {
            const factor = 160 / maxVal;
            r_boost = Math.min(255, Math.round(r * factor));
            g_boost = Math.min(255, Math.round(g * factor));
            b_boost = Math.min(255, Math.round(b * factor));
          }
          
          rgbColors.push({ r: r_boost, g: g_boost, b: b_boost });
        }
        
        if (rgbColors.length === 0) {
          resolve(['#a855f7', '#ec4899', '#6366f1']);
          return;
        }

        // Группируем пиксели по схожести тонов (квантование)
        const groups: { [key: string]: { r: number, g: number, b: number, count: number } } = {};
        rgbColors.forEach((color) => {
          // Округляем до 32 шагов для группировки
          const qr = Math.round(color.r / 32) * 32;
          const qg = Math.round(color.g / 32) * 32;
          const qb = Math.round(color.b / 32) * 32;
          const key = `${qr},${qg},${qb}`;
          
          if (!groups[key]) {
            groups[key] = { r: color.r, g: color.g, b: color.b, count: 1 };
          } else {
            groups[key].r += color.r;
            groups[key].g += color.g;
            groups[key].b += color.b;
            groups[key].count += 1;
          }
        });

        // Сортируем группы по количеству пикселей
        const sortedGroups = Object.values(groups).sort((a, b) => b.count - a.count);
        
        const hexColors = sortedGroups.slice(0, 3).map((g) => {
          // Высчитываем среднее значение цвета в группе
          const avgR = Math.round(g.r / g.count);
          const avgG = Math.round(g.g / g.count);
          const avgB = Math.round(g.b / g.count);
          return '#' + ((1 << 24) + (avgR << 16) + (avgG << 8) + avgB).toString(16).slice(1);
        });
        
        // Дополняем цвета, если картинка монохромная
        if (hexColors.length < 1) hexColors.push('#a855f7');
        if (hexColors.length < 2) hexColors.push('#ec4899');
        if (hexColors.length < 3) hexColors.push('#6366f1');
        
        resolve(hexColors);
      } catch (err) {
        console.warn('Dynamic color extraction failed:', err);
        resolve(['#a855f7', '#ec4899', '#6366f1']);
      }
    };
    
    img.onerror = () => {
      resolve(['#a855f7', '#ec4899', '#6366f1']);
    };
    
    // Запуск загрузки
    img.src = imageUrl;
  });
};
