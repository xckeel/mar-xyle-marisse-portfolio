import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ScrollProgress from '@/components/ScrollProgress';
import RevealController from '@/components/RevealController';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mar Xyle Marisse Bacas - Valenton— Virtual Executive Assistant',
  description:
    'Mar Xyle Marisse Bacas - Valenton — Virtual Executive Assistant providing administrative, operations, research and board-level support. Organized. Reliable. Proactive. Detail-Oriented.',
};

export const viewport: Viewport = {
  themeColor: '#0E1622',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealController />
      </body>
    </html>
  );
}
