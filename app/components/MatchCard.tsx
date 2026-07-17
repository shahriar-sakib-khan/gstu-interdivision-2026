import { Match } from '../lib/types';
import { getTeamGradient } from '../lib/utils';

export default function MatchCard({ match, matchNumber }: { match: Match, matchNumber?: number }) {
  const isFullTime = match.status === 'FULL_TIME';
  const matchId = parseInt(match.id);
  
  let stage = 'GROUP';
  if (matchId === 13 || matchId === 14) stage = 'SEMI';
  if (matchId === 15) stage = 'FINAL';
  
  const matchTime = match.time;
  
  let cardClass = "w-full bg-white dark:bg-[#1e1e1e] rounded-[24px] border border-gray-100 dark:border-white/5 shadow-sm dark:shadow-none overflow-hidden transition-all duration-300";
  
  const homeGoals = (match as any).goals?.filter((g: any) => g.teamType === 'HOME') || [];
  const awayGoals = (match as any).goals?.filter((g: any) => g.teamType === 'AWAY') || [];

  return (
    <div className="mb-6">
      <div className={cardClass}>
        {/* Top Header */}
        <div className="px-6 py-4 flex justify-between items-center text-[13px] text-gray-500 dark:text-gray-400 font-medium">
          <span>{matchTime}</span>
          <span className={match.status === 'LIVE' ? 'text-red-500 animate-pulse' : ''}>
            {match.status === 'FULL_TIME' ? 'FT' : match.status === 'SCHEDULED' ? '' : match.status}
          </span>
        </div>
        
        {/* Match Content */}
        <div className="px-6 py-2 flex flex-row items-center justify-between relative">
          {/* Home Team */}
          <div className="flex flex-col items-center flex-1">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold bg-gradient-to-br ${getTeamGradient(match.homeTeam)} shadow-md dark:shadow-lg mb-3`}>
              {match.homeTeam.substring(0, 1)}
            </div>
            <span className="font-medium text-gray-900 dark:text-white text-sm">
              {match.homeTeam}
            </span>
          </div>

          {/* Center Score */}
          <div className="flex flex-col items-center justify-center px-4 -mt-6">
            {(isFullTime || match.status === 'HALF_TIME' || match.status === 'LIVE') ? (
              <div className="flex items-center gap-3 text-4xl font-semibold text-gray-900 dark:text-white tracking-widest">
                <span>{match.homeScore}</span>
                <span className="text-gray-300 dark:text-gray-500 font-light">-</span>
                <span>{match.awayScore}</span>
              </div>
            ) : (
              <div className="text-center">
                <span className="text-xs font-bold text-gray-400 dark:text-gray-600 tracking-widest">VS</span>
              </div>
            )}
          </div>
          
          {/* Away Team */}
          <div className="flex flex-col items-center flex-1">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold bg-gradient-to-br ${getTeamGradient(match.awayTeam)} shadow-md dark:shadow-lg mb-3`}>
              {match.awayTeam.substring(0, 1)}
            </div>
            <span className="font-medium text-gray-900 dark:text-white text-sm">
              {match.awayTeam}
            </span>
          </div>
        </div>
        
        {/* Goal Scorers */}
        {(homeGoals.length > 0 || awayGoals.length > 0) && (
          <div className="px-8 pb-6 pt-2 flex justify-between">
            {/* Home Goals */}
            <div className="flex-1 flex flex-col gap-1.5 items-start">
              {homeGoals.map((goal: any, idx: number) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {goal.playerName}
                    {goal.isOwnGoal && <span className="text-red-500 dark:text-red-400 text-[10px] ml-1 font-bold uppercase">(OG)</span>}
                  </span>
                  <div className="flex gap-0.5 opacity-80">
                    {Array(goal.count).fill(0).map((_, i) => (
                      <span key={i} className="text-[10px]">⚽</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Away Goals */}
            <div className="flex-1 flex flex-col gap-1.5 items-end">
              {awayGoals.map((goal: any, idx: number) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <div className="flex gap-0.5 opacity-80">
                    {Array(goal.count).fill(0).map((_, i) => (
                      <span key={i} className="text-[10px]">⚽</span>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {goal.isOwnGoal && <span className="text-red-500 dark:text-red-400 text-[10px] mr-1 font-bold uppercase">(OG)</span>}
                    {goal.playerName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MOTM */}
        {match.motm && (
          <div className="px-6 pb-6 flex justify-center">
            <span className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 px-4 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-white/10">
              <span className="text-blue-500 dark:text-blue-400">✨</span>
              <span className="text-gray-400 dark:text-gray-400">MOTM:</span> {match.motm}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
