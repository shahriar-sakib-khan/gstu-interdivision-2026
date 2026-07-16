import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import { LanguageProvider } from './lib/LanguageContext';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Football Tournament | GSTU',
  description: 'Gopalganj Science and Technology University Inter-Division Football Tournament 2026',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.className} min-h-screen pb-12`}>
        <LanguageProvider>
          <Header />
          <Navigation />
          <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
