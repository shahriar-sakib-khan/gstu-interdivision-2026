import { Standing } from '../lib/types';
import { getTeamGradient } from '../lib/utils';

export default function StandingsTable({ standings, title }: { standings: Standing[], title?: string }) {
  const sortedStandings = [...standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });

  const getTeamLogo = (teamName: string) => {
    return teamName.substring(0, 3).toUpperCase();
  };

  return (
    <div className="mb-12">
      <h3 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 tracking-[0.2em] uppercase px-2 mb-4 mt-6 flex items-center gap-3 transition-colors">
        <span className="w-8 h-px bg-gray-300 dark:bg-white/20 transition-colors"></span>
        <span>{title}</span>
        <span className="w-8 h-px bg-gray-300 dark:bg-white/20 transition-colors"></span>
      </h3>
      <div className="bg-white dark:bg-white/[0.02] backdrop-blur-md rounded-[24px] border border-gray-100 dark:border-white/10 overflow-hidden shadow-xl dark:shadow-2xl transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] text-gray-500 uppercase tracking-widest bg-gray-50/50 dark:bg-white/[0.02] border-b border-gray-100 dark:border-white/10 transition-colors">
              <tr>
                <th className="px-6 py-4 font-semibold">Club</th>
                <th className="px-4 py-4 font-semibold text-center">MP</th>
                <th className="px-4 py-4 font-semibold text-center">W</th>
                <th className="px-4 py-4 font-semibold text-center">D</th>
                <th className="px-4 py-4 font-semibold text-center">L</th>
                <th className="px-4 py-4 font-semibold text-center hidden sm:table-cell text-gray-500 dark:text-gray-400">GF</th>
                <th className="px-4 py-4 font-semibold text-center hidden sm:table-cell text-gray-500 dark:text-gray-400">GA</th>
                <th className="px-4 py-4 font-semibold text-center text-gray-500 dark:text-gray-400">GD</th>
                <th className="px-6 py-4 font-bold text-center text-gray-900 dark:text-white">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5 transition-colors">
              {sortedStandings.map((stat, idx) => (
                <tr key={stat.team} className="hover:bg-black/5 dark:hover:bg-white/[0.02] transition-colors duration-200">
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className={`text-[10px] sm:text-xs font-bold w-3 sm:w-5 ${idx < 2 ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>{idx + 1}</span>
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br ${getTeamGradient(stat.team)} flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-white shadow-inner ring-1 ring-black/10 dark:ring-white/10 shrink-0`}>
                        {stat.team.substring(0, 3).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-800 dark:text-gray-200 tracking-tight sm:tracking-wide text-[11px] sm:text-sm truncate transition-colors">{stat.team}</span>
                    </div>
                  </td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-500 dark:text-gray-400 text-[11px] sm:text-sm transition-colors">{stat.played}</td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-500 dark:text-gray-400 text-[11px] sm:text-sm transition-colors">{stat.won}</td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-500 dark:text-gray-400 text-[11px] sm:text-sm transition-colors">{stat.drawn}</td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-500 dark:text-gray-400 text-[11px] sm:text-sm transition-colors">{stat.lost}</td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-400 dark:text-gray-500 text-[11px] sm:text-sm hidden sm:table-cell transition-colors">{stat.goalsFor}</td>
                  <td className="px-2 sm:px-4 py-4 text-center text-gray-400 dark:text-gray-500 text-[11px] sm:text-sm hidden sm:table-cell transition-colors">{stat.goalsAgainst}</td>
                  <td className="px-2 sm:px-4 py-4 text-center font-medium text-gray-600 dark:text-gray-300 text-[11px] sm:text-sm transition-colors">{stat.goalDifference > 0 ? `+${stat.goalDifference}` : stat.goalDifference}</td>
                  <td className="px-4 sm:px-6 py-4 text-center font-bold text-gray-900 dark:text-white text-sm sm:text-base transition-colors">{stat.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
