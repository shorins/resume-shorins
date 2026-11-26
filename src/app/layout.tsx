import type { Metadata } from 'next';
import './globals.css';
import './resume.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: { default: 'Сергей Шорин — Technical AI Product Engineer', template: '%s | Сергей Шорин' },
  description: 'Python Backend, AI и разработка устройств. Опыт Сергея Шорина в Axiomate Lab, Hyperion и МАИ.',
  metadataBase: new URL('https://resume-shorins.vercel.app'),
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body><Header />{children}<Footer /></body></html>;
}
