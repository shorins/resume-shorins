// src/app/data/musicData.ts

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string; // Ссылка на аудиофайл (локальная или внешняя)
  coverUrl: string; // Обложка трека
  comment: string; // Сохранено для совместимости
  duration: string; // Формат "MM:SS"
  themeColors?: string[]; // Неоновая палитра
}

export const musicData: Track[] = [
  {
    id: "skip-to-the-bip",
    title: "Skip To The Bip (Brazil Mix)",
    artist: "Club Des Belugas",
    url: "/music-test/Club Des Belugas - Skip To The Bip (Brazil Mix).mp3",
    coverUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=400&auto=format&fit=crop",
    comment: "",
    duration: "04:45",
    themeColors: ["#f59e0b", "#d97706", "#ec4899"] // Золотой -> Темно-оранжевый -> Розовый
  },
  {
    id: "kai-angel-amy",
    title: "amy",
    artist: "Kai Angel",
    url: "/music-test/Kai Angel - amy.mp3",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&auto=format&fit=crop",
    comment: "",
    duration: "02:47",
    themeColors: ["#10b981", "#06b6d4", "#a855f7"] // Изумрудный -> Циан -> Фиолетовый
  },
  {
    id: "lizot-daddy-cool",
    title: "Daddy Cool",
    artist: "Lizot",
    url: "/music-test/Lizot - Daddy Cool.mp3",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400&auto=format&fit=crop",
    comment: "",
    duration: "02:38",
    themeColors: ["#ec4899", "#3b82f6", "#f43f5e"] // Розовый -> Синий -> Красный
  },
  {
    id: "yeat-my-wrist",
    title: "My wrist",
    artist: "Yeat",
    url: "/music-test/Yeat - My wrist.mp3",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop",
    comment: "",
    duration: "03:11",
    themeColors: ["#8b5cf6", "#a855f7", "#6366f1"] // Фиолетовый -> Маджента -> Индиго
  },
  {
    id: "max-korzh-maly",
    title: "Малый повзрослел",
    artist: "Макс Корж",
    url: "/music-test/Макс Корж - Малый повзрослел.mp3",
    coverUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=400&auto=format&fit=crop",
    comment: "",
    duration: "03:32",
    themeColors: ["#f97316", "#ef4444", "#facc15"] // Оранжевый -> Красный -> Желтый
  }
];
