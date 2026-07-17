import { PlayerStat } from '../lib/types';
import { getTeamGradient } from '../lib/utils';

export interface StatItem {
  name: string;
  team?: string;
  count: number;
}

export default function TopStats({ title, label, stats }: { title: string, label: string, stats: StatItem[] }) {
  const sortedStats = [...stats]
    .filter(s => s.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <div className="bg-[#1e1e1e] dark:bg-[#1e1e1e] rounded-[24px] border border-white/5 overflow-hidden mb-6">
      <div className="px-6 py-4 border-b border-white/5">
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      
      <div className="px-6 py-3 border-b border-white/5 flex justify-between text-xs font-medium text-gray-500 uppercase tracking-wider">
        <span>Player</span>
        <span>{label}</span>
      </div>

      <div className="flex flex-col">
        {sortedStats.map((player, idx) => (
          <div key={`${player.name}-${player.team}`} className="flex items-center justify-between px-6 py-3.5 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
            <div className="flex items-center gap-5">
              <span className="text-gray-500 font-medium text-sm w-4">{idx + 1}</span>
              <div className="flex items-center gap-3">
                <div>
                  <div className="font-medium text-gray-200 text-sm">{player.name}</div>
                  {player.team && (
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${getTeamGradient(player.team)} shadow-inner`} />
                      <div className="text-[11px] text-gray-500">
                        {player.team}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center w-8">
              <div className="font-bold text-lg text-white">{player.count}</div>
            </div>
          </div>
        ))}
        {sortedStats.length === 0 && (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">
            No stats available yet
          </div>
        )}
      </div>
    </div>
  );
}
