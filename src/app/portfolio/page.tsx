import Image from 'next/image';
import type { Metadata } from 'next';
import { portfolioData } from '../data/portfolioData';

export const metadata: Metadata = { title: 'Проекты' };

export default function PortfolioPage() {
  const oil = portfolioData.featuredProject;
  return (
    <main className="cv-width cv-main">
      <header className="cv-project-heading"><h1>Проекты</h1></header>
      <section className="cv-section">
        <h2>Computer Vision</h2>
        <div><h3>Сегментация нефтяных разливов</h3>
          <p>Командный проект МАИ. Обучали YOLOv11 выделять пятна нефти на аэрофотоснимках. Для запуска модели я разработал микросервис на FastAPI.</p>
          <details className="cv-demo" id="oil-spill-demo"><summary>Посмотреть примеры сегментации</summary>
            {oil.demo.images.map((item, index) => <div className="cv-pair" key={item.src}>
              {[item.src, item.maskSrc].map((src, i) => <figure key={src}>
                <Image src={src} alt={`${i ? 'Маска нефтяного пятна' : 'Исходный снимок'}, пример ${index + 1}`} width={500} height={360} sizes="(max-width: 680px) 45vw, 340px" />
                <figcaption>{i ? 'Результат модели' : 'Исходный снимок'}</figcaption>
              </figure>)}
            </div>)}
          </details>
          <a className="cv-more" href={oil.githubLink}>Репозиторий на GitHub ↗</a>
        </div>
      </section>
      <section className="cv-section"><h2>Backend</h2><div><h3>Обработка данных для Hyperion</h3>
        <p>Для аналитической CDP спроектировал два модуля — импорт и первичную обработку данных. Файлы хранятся в MinIO, связанные записи — в PostgreSQL. Фоновые задачи Celery рассчитывают признаки для сегментации пользователей.</p>
      </div></section>
      <section className="cv-section"><h2>AI-продукты</h2><div><h3>Telegram-бот для обучения сотрудников</h3>
        <p>Бот помогает новым сотрудникам ресторанов пройти адаптацию. Я разрабатывал backend на Aiogram и сценарии общения с AI.</p>
      </div></section>
    </main>
  );
}
