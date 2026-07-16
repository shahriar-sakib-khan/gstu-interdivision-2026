'use client';

import MatchCard from './components/MatchCard';
import { MATCHES, TRANSLATIONS } from './lib/data';
import { useLanguage } from './lib/LanguageContext';

export default function Home() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  // Group matches by date
  const matchesByDate = MATCHES.reduce((acc, match) => {
    if (!acc[match.date]) {
      acc[match.date] = [];
    }
    acc[match.date].push(match);
    return acc;
  }, {} as Record<string, typeof MATCHES>);

  return (
    <div className="flex flex-col gap-6">
      {Object.entries(matchesByDate).map(([date, matches]) => (
        <div key={date} className="flex flex-col gap-3">
          <h3 className="text-gray-900 dark:text-[#e8eaed] font-semibold px-2">
            {t[date as keyof typeof t] || date}
          </h3>
          <div className="flex flex-col gap-0">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
