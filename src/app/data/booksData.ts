// src/app/data/booksData.ts

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number; // 1 to 5
  finishedDate: string;
  tags: string[];
  thoughts: string;
}

export const booksData: Book[] = [
  {
    id: "grokking-deep-learning",
    title: "Грокаем глубокое обучение",
    author: "Эндрю Траск",
    coverUrl: "/books/grokking-dl.jpg",
    rating: 5,
    finishedDate: "Март 2024",
    tags: ["Deep Learning", "ML", "Python"],
    thoughts: "Идеальная книга для старта в DL. Автор объясняет фундаментальные концепции (обратное распространение ошибки, градиентный спуск, сверточные и рекуррентные сети) на чистом Python без использования фреймворков. Это помогло мне сформировать интуитивное понимание математики под капотом PyTorch."
  },
  {
    id: "designing-data-intensive-apps",
    title: "Проектирование высоконагруженных приложений",
    author: "Мартин Клеппман",
    coverUrl: "/books/ddia.jpg",
    rating: 5,
    finishedDate: "Январь 2025",
    tags: ["System Design", "Databases", "Backend"],
    thoughts: "Настоящая библия распределенных систем. Книга подробно разбирает внутреннее устройство баз данных, индексов, систем репликации и партиционирования. Чтение этой книги критически помогло мне при проектировании масштабируемой архитектуры сервисов для Telegram-бота и проекта Цифровой Кафедры."
  },
  {
    id: "clean-architecture",
    title: "Чистая архитектура",
    author: "Роберт Мартин",
    coverUrl: "/books/clean-arch.jpg",
    rating: 4,
    finishedDate: "Сентябрь 2024",
    tags: ["Software Design", "Patterns", "Architecture"],
    thoughts: "Книга учит отделять бизнес-логику от фреймворков и баз данных. Дядя Боб хорошо объясняет принципы SOLID на уровне архитектуры компонентов. Применил концепции чистой архитектуры при рефакторинге backend-сервера на FastAPI, чтобы отделить инференс ML-модели от сетевого слоя API."
  },
  {
    id: "thinking-fast-and-slow",
    title: "Думай медленно... решай быстро",
    author: "Даниэль Канеман",
    coverUrl: "/books/thinking.jpg",
    rating: 5,
    finishedDate: "Июнь 2024",
    tags: ["Psychology", "Decision Making", "Soft Skills"],
    thoughts: "Фундаментальный труд о двух системах мышления. Очень полезно для управления командой и ведения переговоров. Помогает отслеживать когнитивные искажения у себя и коллег, принимать более взвешенные технические и управленческие решения во время Agile-спринтов."
  }
];
