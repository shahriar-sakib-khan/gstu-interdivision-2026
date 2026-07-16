'use client';

import TopStats from '../components/TopStats';
import { PLAYER_STATS, TRANSLATIONS } from '../lib/data';
import { useLanguage } from '../lib/LanguageContext';

export default function StatsPage() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#e8eaed] mb-2 px-1">{t.stats}</h2>
      <TopStats stats={PLAYER_STATS} />
    </div>
  );
}
