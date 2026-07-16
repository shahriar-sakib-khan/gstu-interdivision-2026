import { prisma } from '../../../lib/prisma';
import { notFound } from 'next/navigation';
import { updateMatchAction, addGoalAction, removeGoalAction, getPlayerSuggestions } from '../../../lib/actions';

export default async function EditMatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await prisma.match.findUnique({
    where: { id },
    include: { goals: true }
  });

  if (!match) return <div>Match not found</div>;

  const playerSuggestions = await getPlayerSuggestions();
  const homeGoals = match.goals.filter((g: any) => g.teamType === 'HOME');
  const awayGoals = match.goals.filter((g: any) => g.teamType === 'AWAY');

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Edit Match {match.id}</h1>
        <div className="text-xl font-black">{match.homeTeam} vs {match.awayTeam}</div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-bold mb-4">Match Details</h2>
        <form action={updateMatchAction.bind(null, match.id)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Time</label>
              <input name="time" defaultValue={match.time} className="w-full border dark:border-gray-600 rounded px-3 py-2 bg-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select name="status" defaultValue={match.status} className="w-full border dark:border-gray-600 rounded px-3 py-2 bg-transparent dark:bg-slate-800">
                <option value="SCHEDULED">SCHEDULED</option>
                <option value="LIVE">LIVE</option>
                <option value="FULL_TIME">FULL_TIME</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">{match.homeTeam} Score</label>
              <input type="number" min="0" name="homeScore" defaultValue={match.homeScore} className="w-full border dark:border-gray-600 rounded px-3 py-2 bg-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{match.awayTeam} Score</label>
              <input type="number" min="0" name="awayScore" defaultValue={match.awayScore} className="w-full border dark:border-gray-600 rounded px-3 py-2 bg-transparent" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Man of the Match</label>
            <input name="motm" list="player-suggestions" defaultValue={match.motm || ''} className="w-full border dark:border-gray-600 rounded px-3 py-2 bg-transparent" />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition font-medium">
            Save Match Details
          </button>
        </form>
      </div>

      <datalist id="player-suggestions">
        {playerSuggestions.map(name => (
          <option key={name} value={name} />
        ))}
      </datalist>

      <div className="grid sm:grid-cols-2 gap-6">
        <GoalEditor teamName={match.homeTeam} teamType="HOME" goals={homeGoals} matchId={match.id} />
        <GoalEditor teamName={match.awayTeam} teamType="AWAY" goals={awayGoals} matchId={match.id} />
      </div>
    </div>
  );
}

function GoalEditor({ teamName, teamType, goals, matchId }: { teamName: string, teamType: string, goals: any[], matchId: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow">
      <h3 className="font-bold mb-4">{teamName} Goals</h3>
      
      <ul className="space-y-2 mb-4">
        {goals.map(goal => (
          <li key={goal.id} className="flex justify-between items-center bg-gray-50 dark:bg-slate-700/50 p-2 rounded text-sm">
            <span>{goal.playerName} ({goal.count})</span>
            <form action={removeGoalAction.bind(null, goal.id, matchId)}>
              <button type="submit" className="text-red-500 hover:text-red-700 font-bold px-2">&times;</button>
            </form>
          </li>
        ))}
        {goals.length === 0 && <li className="text-sm text-gray-500 italic">No goals recorded</li>}
      </ul>

      <form action={async (formData) => {
        'use server';
        const name = formData.get('playerName') as string;
        const count = parseInt(formData.get('count') as string) || 1;
        await addGoalAction(matchId, teamType, name, count);
      }} className="space-y-3 border-t dark:border-gray-700 pt-4">
        <div>
          <label className="block text-xs font-medium mb-1">Player Name</label>
          <input required name="playerName" list="player-suggestions" className="w-full border dark:border-gray-600 rounded px-2 py-1.5 text-sm bg-transparent" placeholder="Start typing..." />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Goals</label>
          <input required type="number" min="1" defaultValue="1" name="count" className="w-full border dark:border-gray-600 rounded px-2 py-1.5 text-sm bg-transparent" />
        </div>
        <button type="submit" className="w-full bg-gray-100 dark:bg-slate-700 text-sm font-medium py-1.5 rounded hover:bg-gray-200 dark:hover:bg-slate-600 transition">
          Add Goal
        </button>
      </form>
    </div>
  );
}
