'use client';

import StandingsTable from '../components/StandingsTable';
import { STANDINGS, TRANSLATIONS } from '../lib/data';
import { useLanguage } from '../lib/LanguageContext';

export default function StandingsPage() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#e8eaed] mb-2 px-1">{t.standings}</h2>
      <StandingsTable standings={STANDINGS} />
    </div>
  );
}
