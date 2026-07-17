import MatchCard from './components/MatchCard';
import { prisma } from './lib/prisma';

export default async function Home() {
  const matches = await prisma.match.findMany();

  const parseMatchDate = (match: any) => {
    if (match.date === 'TBD' || match.time === 'TBD') return new Date(2100, 0, 1).getTime();
    const d = new Date(`${match.date} ${match.time}`);
    return isNaN(d.getTime()) ? new Date(2100, 0, 1).getTime() : d.getTime();
  };

  matches.sort((a, b) => parseMatchDate(a) - parseMatchDate(b));

  const matchesWithNumber = matches.map((match, index) => ({
    ...match,
    matchNumber: index + 1
  }));

  // Group matches by date
  const matchesByDate = matchesWithNumber.reduce((acc, match) => {
    if (!acc[match.date]) {
      acc[match.date] = [];
    }
    acc[match.date].push(match);
    return acc;
  }, {} as Record<string, typeof matchesWithNumber>);

  return (
    <div className="flex flex-col gap-6">
      {Object.entries(matchesByDate).map(([date, dayMatches]) => (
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
            {dayMatches.map((match) => (
              <MatchCard key={match.id} match={match as any} matchNumber={match.matchNumber} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
