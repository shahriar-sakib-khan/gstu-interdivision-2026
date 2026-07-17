'use client';

import { useState, useEffect } from 'react';
import MatchCard from '../../components/MatchCard';
import { updateMatchAction, addGoalAction, removeGoalAction } from '../../lib/actions';
import { Match } from '../../lib/types';
import { getTeamGradient } from '../../lib/utils';

function parseDateForInput(dateStr: string) {
  if (!dateStr || dateStr === 'TBD') return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseTimeForInput(timeStr: string) {
  if (!timeStr || timeStr === 'TBD') return '';
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return '';
  let [_, h, m, ampm] = match;
  let hour = parseInt(h);
  if (ampm.toUpperCase() === 'PM' && hour < 12) hour += 12;
  if (ampm.toUpperCase() === 'AM' && hour === 12) hour = 0;
  return `${hour.toString().padStart(2, '0')}:${m}`;
}

export default function AdminMatchCard({ 
  match, 
  playerSuggestions,
  matchNumber
}: { 
  match: Match, 
  playerSuggestions: string[],
  matchNumber?: number
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const matchIdInt = parseInt(match.id);
  const isGroupStage = matchIdInt <= 12;

  const homeGoals = (match as any).goals?.filter((g: any) => g.teamType === 'HOME') || [];
  const awayGoals = (match as any).goals?.filter((g: any) => g.teamType === 'AWAY') || [];

  const defaultDate = parseDateForInput(match.date);
  const defaultTime = parseTimeForInput(match.time);

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isExpanded]);

  return (
    <div className="relative mb-8">
      <MatchCard match={match} matchNumber={matchNumber} />
      
      {/* Edit Button moved below the match card to prevent overlapping with status */}
      <button 
        onClick={() => setIsExpanded(true)}
        className="mt-3 w-full bg-white hover:bg-gray-50 dark:bg-white/5 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 text-sm font-bold px-4 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 border border-gray-200 dark:border-white/10 shadow-sm"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
        Edit Match Details ✏️
      </button>

      {isExpanded && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#0f1115] w-full max-w-4xl rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl my-8 relative flex flex-col max-h-[90vh]">
            <div className="sticky top-0 bg-gray-50 dark:bg-[#0f1115] z-20 border-b border-gray-200 dark:border-white/10 px-6 py-4 flex justify-between items-center rounded-t-3xl">
              <h4 className="font-bold text-lg text-gray-900 dark:text-white tracking-wide">Edit Match ⚙️</h4>
              <button 
                onClick={() => setIsExpanded(false)}
                className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors bg-gray-200/50 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 p-2 rounded-full"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 sm:p-8 flex flex-col">
              
              <form 
                id={`match-settings-${match.id}`}
                action={async (formData) => {
                  await updateMatchAction(match.id, formData);
                  setIsExpanded(false);
                }} 
              >
                {/* Top Row: Date, Time, Status */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
                  <div className="flex gap-4 items-center">
                    <div>
                      <input type="date" name="date" defaultValue={defaultDate} className="bg-transparent text-gray-900 dark:text-gray-300 font-bold tracking-wider text-sm sm:text-base outline-none border-b border-gray-300 dark:border-white/20 focus:border-blue-500 pb-1 transition-colors dark:[color-scheme:dark]" title="Select Date" />
                    </div>
                    <div>
                      <input type="time" name="time" defaultValue={defaultTime} className="bg-transparent text-gray-900 dark:text-gray-300 font-bold tracking-wider text-sm sm:text-base outline-none border-b border-gray-300 dark:border-white/20 focus:border-blue-500 pb-1 transition-colors dark:[color-scheme:dark]" title="Select Time" />
                    </div>
                  </div>

                  <div>
                    <select name="status" defaultValue={match.status} className="bg-transparent text-gray-900 dark:text-gray-300 font-bold tracking-wider text-sm sm:text-base outline-none border-b border-gray-300 dark:border-white/20 focus:border-blue-500 pb-1 cursor-pointer appearance-none transition-colors text-right">
                      <option value="SCHEDULED" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">SCHEDULED</option>
                      <option value="HALF_TIME" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">HALF_TIME</option>
                      <option value="FULL_TIME" className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">FULL_TIME</option>
                    </select>
                  </div>
                </div>
              </form>

              {/* Teams */}
              <div className="flex flex-row items-center justify-between mb-8 mt-2">
                <div className="flex flex-col items-center flex-1 w-0">
                  <span className={`font-black text-3xl sm:text-5xl text-center tracking-tight truncate w-full bg-clip-text text-transparent bg-gradient-to-br ${getTeamGradient(match.homeTeam)}`}>
                    {match.homeTeam}
                  </span>
                  <span className="text-5xl font-black text-gray-900 dark:text-white mt-4 tracking-tighter">{match.homeScore}</span>
                </div>
                <div className="flex flex-col items-center justify-center shrink-0 px-4">
                  <span className="text-sm font-bold text-gray-400 dark:text-gray-500 tracking-[0.3em]">VS</span>
                </div>
                <div className="flex flex-col items-center flex-1 w-0">
                  <span className={`font-black text-3xl sm:text-5xl text-center tracking-tight truncate w-full bg-clip-text text-transparent bg-gradient-to-br ${getTeamGradient(match.awayTeam)}`}>
                    {match.awayTeam}
                  </span>
                  <span className="text-5xl font-black text-gray-900 dark:text-white mt-4 tracking-tighter">{match.awayScore}</span>
                </div>
              </div>

              {/* Goals */}
              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <GoalEditor teamName={match.homeTeam} teamType="HOME" goals={homeGoals} matchId={match.id} />
                <GoalEditor teamName={match.awayTeam} teamType="AWAY" goals={awayGoals} matchId={match.id} />
              </div>

              {/* MOTM & Save */}
              <div className="border-t border-gray-200 dark:border-white/10 pt-8 mt-4">
                <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3 text-center">Man of the Match 🏆</label>
                <div className="max-w-sm mx-auto flex flex-col sm:flex-row gap-3">
                  <input form={`match-settings-${match.id}`} name="motm" list="player-suggestions" defaultValue={match.motm || ''} className="w-full border border-gray-300 dark:border-white/10 rounded-xl px-4 py-3.5 bg-gray-50 dark:bg-black/40 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 text-center" placeholder="Player name..." />
                  <button form={`match-settings-${match.id}`} type="submit" className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-8 py-3.5 transition-all duration-300 font-bold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] shrink-0 w-full sm:w-auto">
                    Save
                  </button>
                </div>
              </div>

              <datalist id="player-suggestions">
                {playerSuggestions.map(name => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GoalEditor({ teamName, teamType, goals, matchId }: { teamName: string, teamType: string, goals: any[], matchId: string }) {
  const [isOwnGoal, setIsOwnGoal] = useState(false);
  
  return (
    <div className="bg-gray-100 dark:bg-black/30 p-6 rounded-2xl border border-gray-200 dark:border-white/5">
      <h3 className="font-bold mb-5 flex items-center justify-center gap-3 text-gray-900 dark:text-white text-sm tracking-wide">
        <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
        {teamName}
      </h3>
      
      <ul className="space-y-2 mb-6">
        {goals.map(goal => (
          <li key={goal.id} className="flex justify-between items-center bg-white dark:bg-white/5 p-2.5 rounded-xl border border-gray-200 dark:border-white/5 text-sm group transition-colors shadow-sm dark:shadow-none hover:bg-gray-50 dark:hover:bg-white/10">
            <span className="font-medium text-gray-800 dark:text-gray-300">
              {goal.playerName} 
              {goal.count > 1 && <span className="text-gray-500 ml-1">({goal.count} ⚽)</span>}
              {goal.count === 1 && <span className="text-gray-400 ml-1">⚽</span>}
              {goal.isOwnGoal && <span className="text-red-600 dark:text-red-400 text-[10px] ml-2 font-bold px-1.5 py-0.5 bg-red-100 dark:bg-red-500/10 rounded-md uppercase tracking-wider">(OG)</span>}
            </span>
            <form action={removeGoalAction.bind(null, goal.id, matchId)}>
              <button type="submit" className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 font-bold px-2 py-0.5 rounded-lg transition-colors opacity-100 sm:opacity-50 group-hover:opacity-100">&times;</button>
            </form>
          </li>
        ))}
        {goals.length === 0 && <li className="text-[13px] text-gray-500 py-2 text-center">No goals recorded</li>}
      </ul>

      <form action={async (formData) => {
        const name = formData.get('playerName') as string;
        const count = parseInt(formData.get('count') as string) || 1;
        const og = formData.get('isOwnGoal') === 'true';
        await addGoalAction(matchId, teamType, name, count, og);
        const form = document.getElementById(`form-${matchId}-${teamType}`) as HTMLFormElement;
        form?.reset();
        setIsOwnGoal(false);
      }} id={`form-${matchId}-${teamType}`} className="space-y-4 border-t border-gray-200 dark:border-white/5 pt-5">
        <div className="relative">
          <input required name="playerName" list="player-suggestions" className="w-full border border-gray-300 dark:border-white/10 rounded-xl px-4 py-3 text-sm bg-white dark:bg-black/40 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-sm dark:shadow-none" placeholder="Player name..." />
        </div>
        
        <div className="flex items-center justify-between pl-1">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className={`w-8 h-4 rounded-full transition-colors relative ${isOwnGoal ? 'bg-red-500' : 'bg-gray-300 dark:bg-white/10'}`}>
              <div className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform shadow-sm ${isOwnGoal ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
            <span className={`text-[10px] font-bold tracking-widest uppercase transition-colors ${isOwnGoal ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-400'}`}>Own Goal</span>
            <input type="hidden" name="isOwnGoal" value={isOwnGoal ? 'true' : 'false'} />
            <input type="checkbox" className="hidden" checked={isOwnGoal} onChange={(e) => setIsOwnGoal(e.target.checked)} />
          </label>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 group">
            <input required type="number" min="1" defaultValue="1" name="count" className="w-full border border-gray-300 dark:border-white/10 rounded-xl pl-8 pr-3 py-3 text-sm bg-white dark:bg-black/40 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-center shadow-sm dark:shadow-none" title="Number of goals" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 group-focus-within:text-blue-500 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            </span>
          </div>
          <button type="submit" className="bg-gray-800 hover:bg-gray-900 dark:bg-white/10 dark:hover:bg-white/20 text-white text-[12px] font-bold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shrink-0 uppercase tracking-wider shadow-sm dark:shadow-none">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Goal
          </button>
        </div>
      </form>
    </div>
  );
}
