import { logoutAction, logoutAndRedirectToSiteAction } from '../lib/actions';
import { verifySession } from '../lib/auth';
import { ReactNode } from 'react';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await verifySession();

  return (
    <div className="min-h-screen relative pb-20">
      {/* RootLayout now handles the global background */}
      
      {session && (
        <>
          {/* Corner Buttons */}
          <div className="absolute top-4 right-4 z-30 flex gap-3 items-center">
            <form action={logoutAndRedirectToSiteAction}>
              <button type="submit" className="text-xs font-bold bg-white dark:bg-white/10 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/20 transition-colors border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-lg backdrop-blur-md">
                Go back to website
              </button>
            </form>
            <form action={logoutAction}>
              <button type="submit" className="text-xs font-bold bg-red-500 dark:bg-red-600/80 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors shadow-sm dark:shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                Logout
              </button>
            </form>
          </div>

          <header className="py-6 px-6 relative z-10 border-b border-gray-200 dark:border-white/5 bg-white/40 dark:bg-black/20 backdrop-blur-xl transition-colors">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
              <div className="text-xl font-black tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-400 dark:to-teal-500 flex items-center gap-2">
                ⚽ Admin Dashboard ⚙️
              </div>
            </div>
          </header>
        </>
      )}
      
      <main className={`max-w-4xl mx-auto px-4 relative ${session ? 'mt-8' : ''}`}>
        {children}
      </main>
    </div>
  );
}
