import { prisma } from '../lib/prisma';
import Link from 'next/link';

export default async function AdminDashboard() {
  const matches = await prisma.match.findMany();
  matches.sort((a, b) => parseInt(a.id) - parseInt(b.id));

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Matches</h1>
      
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow overflow-hidden">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {matches.map(match => (
            <li key={match.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
              <Link href={`/admin/match/${match.id}`} className="block p-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">
                      {match.homeTeam} vs {match.awayTeam}
                    </p>
                    <p className="mt-1 flex items-center text-sm text-gray-500 dark:text-gray-400">
                      {match.date} &middot; {match.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                      {match.status}
                    </span>
                    <span className="text-lg font-bold">
                      {match.homeScore} - {match.awayScore}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
