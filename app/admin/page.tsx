import { prisma } from '../lib/prisma';
import { getPlayerSuggestions } from '../lib/actions';
import AdminMatchCard from './components/AdminMatchCard';

export default async function AdminDashboard() {
  const matches = await prisma.match.findMany({
    include: { goals: true }
  });

  const parseMatchDate = (match: any) => {
    if (match.date === 'TBD' || match.time === 'TBD') return new Date(2100, 0, 1).getTime();
    const d = new Date(`${match.date} ${match.time}`);
    return isNaN(d.getTime()) ? new Date(2100, 0, 1).getTime() : d.getTime();
  };

  matches.sort((a: any, b: any) => parseMatchDate(a) - parseMatchDate(b));

  const matchesWithNumber = matches.map((match: any, index: number) => ({
    ...match,
    matchNumber: index + 1
  }));

  const playerSuggestions = await getPlayerSuggestions();

  // Group matches by date
  const matchesByDate = matchesWithNumber.reduce((acc: any, match: any) => {
    if (!acc[match.date]) {
      acc[match.date] = [];
    }
    acc[match.date].push(match);
    return acc;
  }, {} as Record<string, typeof matchesWithNumber>);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Tournament</h1>
      </div>
      
      <div className="flex flex-col gap-6">
        {Object.entries(matchesByDate).map(([date, dayMatches]: any) => (
          <div key={date} className="flex flex-col gap-3">
            <h3 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 tracking-[0.2em] uppercase px-2 mb-2 mt-6 flex items-center gap-3 transition-colors">
              <span className="w-4 h-px bg-gray-300 dark:bg-white/20 transition-colors"></span>
              <span>
                {date}{date !== 'TBD' && (() => {
                  const d = new Date(date);
                  return !isNaN(d.getTime()) ? `, ${d.toLocaleDateString('en-US', { weekday: 'long' })}` : '';
                })()}
              </span>
              <span className="flex-1 h-px bg-gray-200 dark:bg-white/5 transition-colors"></span>
            </h3>
            <div className="flex flex-col gap-0">
              {dayMatches.map((match: any) => (
                <AdminMatchCard 
                  key={match.id} 
                  match={match as any} 
                  playerSuggestions={playerSuggestions} 
                  matchNumber={match.matchNumber}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
