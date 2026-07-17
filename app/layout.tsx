import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Navigation from './components/Navigation';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Football Tournament | GSTU',
  description: 'Gopalganj Science and Technology University Inter-Division Football Tournament 2026',
};

import { ThemeProvider } from './components/ThemeProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} min-h-screen pb-12 text-slate-900 dark:text-slate-100 bg-[#f8fafc] dark:bg-[#0f172a] transition-colors relative`}>
        {/* Subtle Football-Themed Gradient Background */}
        <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/50 via-[#f8fafc] to-[#f8fafc] dark:from-emerald-900/20 dark:via-[#0f172a] dark:to-[#0f172a] pointer-events-none transition-colors"></div>
        <ThemeProvider>
          <Header />
          <Navigation />
          <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
