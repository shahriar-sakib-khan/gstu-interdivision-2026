import TopStats from '../components/TopStats';
import { prisma } from '../lib/prisma';
import { PlayerStat } from '../lib/types';

export default async function StatsPage() {
  const goals = await prisma.goal.findMany({
    include: { match: true }
  });

  const playerStatsMap = new Map<string, PlayerStat>();

  for (const goal of goals) {
    const team = goal.teamType === 'HOME' ? goal.match.homeTeam : goal.match.awayTeam;
    const key = `${goal.playerName}-${team}`;
    
    if (!playerStatsMap.has(key)) {
      playerStatsMap.set(key, {
        name: goal.playerName,
        team: team,
        goals: 0
      });
    }
    
    playerStatsMap.get(key)!.goals += goal.count;
  }

  const PLAYER_STATS = Array.from(playerStatsMap.values());

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#e8eaed] mb-2 px-1">Player Statistics</h2>
      <TopStats stats={PLAYER_STATS} />
    </div>
  );
}
