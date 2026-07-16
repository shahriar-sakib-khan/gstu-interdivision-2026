import { logoutAction } from '../lib/actions';
import Link from 'next/link';
import { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pb-20">
      <header className="bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-white/10 py-4 px-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <Link href="/admin" className="text-xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/" className="text-sm text-blue-600 hover:underline">
              View Site
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="text-sm bg-gray-200 dark:bg-gray-800 px-4 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-700 transition">
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto mt-8 px-4">
        {children}
      </main>
    </div>
  );
}
