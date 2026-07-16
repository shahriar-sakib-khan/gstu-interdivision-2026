import MatchCard from './components/MatchCard';
import { prisma } from './lib/prisma';

export default async function Home() {
  const matches = await prisma.match.findMany();
  matches.sort((a, b) => parseInt(a.id) - parseInt(b.id));

  // Group matches by date
  const matchesByDate = matches.reduce((acc, match) => {
    if (!acc[match.date]) {
      acc[match.date] = [];
    }
    acc[match.date].push(match);
    return acc;
  }, {} as Record<string, typeof matches>);

  return (
    <div className="flex flex-col gap-6">
      {Object.entries(matchesByDate).map(([date, dayMatches]) => (
        <div key={date} className="flex flex-col gap-3">
          <h3 className="text-gray-900 dark:text-[#e8eaed] font-semibold px-2">
            {date}
          </h3>
          <div className="flex flex-col gap-0">
            {dayMatches.map((match) => (
              <MatchCard key={match.id} match={match as any} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
