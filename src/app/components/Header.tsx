import Link from 'next/link';

export default function Header() {
  return (
    <header className="cv-bar">
      <nav className="cv-width cv-nav" aria-label="Основная навигация">
        <Link className="cv-brand" href="/" aria-label="Сергей Шорин — главная"><span aria-hidden="true">сш</span> Сергей Шорин</Link>
        <div><Link href="/#experience">Опыт</Link><Link href="/portfolio">Проекты</Link><a href="mailto:mighty.shorin@yandex.ru">Написать ↗</a></div>
      </nav>
    </header>
  );
}
