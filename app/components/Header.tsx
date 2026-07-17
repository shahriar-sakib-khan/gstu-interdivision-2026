import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-black/40 backdrop-blur-2xl border-b border-gray-200 dark:border-white/5 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" className="fill-gray-900 dark:fill-white transition-colors" stroke="currentColor" strokeWidth="1" />
                <path d="M12 7L16 10V15L12 18L8 15V10L12 7Z" className="fill-white dark:fill-black transition-colors" />
                <path d="M12 7V2M16 10L20.5 8M16 15L20.5 17M12 18V22M8 15L3.5 17M8 10L3.5 8" className="stroke-gray-900 dark:stroke-white transition-colors" strokeWidth="1" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight transition-colors">GSTU Inter-Division</h1>
              <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em] mt-0.5 transition-colors">Football Tournament 2026</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
