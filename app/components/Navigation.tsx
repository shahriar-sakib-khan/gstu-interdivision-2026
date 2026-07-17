'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const tabs = [
    { name: 'Matches', href: '/' },
    { name: 'Points Table', href: '/standings' },
    { name: 'Stats', href: '/stats' },
  ];

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="bg-gray-100 dark:bg-black/40 backdrop-blur-2xl border-b border-gray-200 dark:border-white/5 sticky top-[73px] z-40 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <nav className="flex space-x-1 sm:space-x-2 bg-gray-200/50 dark:bg-white/5 p-1 rounded-xl overflow-x-auto scrollbar-hide transition-colors w-fit">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`
                  relative px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-lg transition-all duration-300
                  ${isActive 
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-white/10 dark:text-white dark:shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/80 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-white/5'
                  }
                `}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
