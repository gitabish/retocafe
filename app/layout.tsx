import type { Metadata } from 'next';
import { Archivo_Black, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

const kinetic = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-kinetic',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Groove Grounds | Sip. Play. Vibe.',
  description: 'Neo-Brutalist Cafe & Gaming Hangout',
  icons: {
    icon: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=128&h=128',
    apple: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=128&h=128',
  },
  openGraph: {
    title: 'Groove Grounds | Sip. Play. Vibe.',
    description: 'Neo-Brutalist Cafe & Gaming Hangout',
    images: ['https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=1200&h=630'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${kinetic.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning className="bg-[#fdfcf5] text-[#1a1a1a] selection:bg-[#ff5c00] selection:text-white antialiased overflow-x-hidden">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
