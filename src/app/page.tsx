import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { career } from './data/career';

export default function Home() {
  return (
    <main className="cv-width cv-main">
      <header className="cv-hero">
        <div>
          <p className="cv-status">Рассматриваю предложения</p>
          <h1>Сергей Шорин</h1>
          <p className="cv-role" lang="en">Technical AI Product Engineer <span>/ Python Backend</span></p>
          <p className="cv-intro">Пишу backend на Python и встраиваю AI в продукты. В Axiomate Lab работаю и с железом — от модели корпуса до испытаний прототипа.</p>
          <div className="cv-links">
            <a className="cv-email" href="mailto:mighty.shorin@yandex.ru"><Mail size={16} aria-hidden />Написать на почту</a>
            <a href="https://github.com/shorins">GitHub <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </div>
        <figure><Image src="/sergey-shorin.jpg" width={500} height={500} sizes="(max-width: 680px) 82px, 200px" priority alt="Сергей Шорин" /><figcaption>Москва, Россия</figcaption></figure>
      </header>
      <section id="experience" className="cv-section">
        <h2>Опыт работы</h2>
        <div>
          {career.map(job => {
            const contributions = (
              <ul className="cv-contributions">
                {job.contributions.map(item => <li key={item}>{item}</li>)}
              </ul>
            );

            return (
              <article className="cv-job" key={job.company}>
                <p className="cv-date">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="cv-position">{job.role}</p>
                {!job.highlight ? contributions : (
                  <details className="cv-job-details">
                    <summary>{job.highlight}<span className="sr-only"> — подробнее о вкладе в {job.company}</span></summary>
                    {contributions}
                  </details>
                )}
              </article>
            );
          })}
          <Link className="cv-more" href="/portfolio">Посмотреть проекты ↗</Link>
        </div>
      </section>
      <section className="cv-section"><h2>Инструменты</h2><dl className="cv-tools">
        <dt>Backend</dt><dd>Python, FastAPI, Aiogram, PostgreSQL, SQLAlchemy, Celery, Redis</dd>
        <dt>AI и ML</dt><dd>PyTorch, YOLO, RAG, LangGraph</dd>
        <dt>Инфраструктура</dt><dd>Linux, Docker Compose, MinIO, GitHub Actions</dd>
      </dl></section>
      <section className="cv-section"><h2>Образование</h2><div>
        <h3>Московский авиационный институт</h3>
        <p>Магистратура · Искусственный интеллект и суперкомпьютерные технологии · выпуск в 2028</p>
        <p>Бакалавриат · Системы автоматизированного проектирования · 2026</p>
        <h3 className="cv-school">Deep Learning School, МФТИ</h3>
        <p>Нейронные сети и компьютерное зрение · диплом I степени · 2025</p>
        <p className="cv-language">Английский — B2</p>
      </div></section>
    </main>
  );
}
