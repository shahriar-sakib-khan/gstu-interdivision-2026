import TopStats, { StatItem } from '../components/TopStats';
import { prisma } from '../lib/prisma';

export default async function StatsPage() {
  const matches = await prisma.match.findMany({
    include: { goals: true }
  });

  const playerStatsMap = new Map<string, StatItem>();
  const motmMap = new Map<string, StatItem>();

  for (const match of matches) {
    // Process MOTM
    if (match.motm) {
      // Find team if player has scored goals
      let team = undefined;
      const playerGoal = match.goals.find(g => g.playerName.toLowerCase() === match.motm!.toLowerCase());
      if (playerGoal) {
        team = playerGoal.teamType === 'HOME' ? match.homeTeam : match.awayTeam;
      }

      const motmKey = match.motm.toLowerCase();
      if (!motmMap.has(motmKey)) {
        motmMap.set(motmKey, { name: match.motm, team, count: 0 });
      }
      motmMap.get(motmKey)!.count += 1;
    }

    // Process Goals
    for (const goal of match.goals) {
      if (goal.isOwnGoal) continue;

      const team = goal.teamType === 'HOME' ? match.homeTeam : match.awayTeam;
      const key = `${goal.playerName}-${team}`;
      
      if (!playerStatsMap.has(key)) {
        playerStatsMap.set(key, {
          name: goal.playerName,
          team: team,
          count: 0
        });
      }
      
      playerStatsMap.get(key)!.count += goal.count;
    }
  }

  const PLAYER_STATS = Array.from(playerStatsMap.values());
  const MOTM_STATS = Array.from(motmMap.values());

  return (
    <div className="flex flex-col gap-8 mb-12">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Player Statistics</h2>
        <TopStats title="Stat Leaders" label="Goals" stats={PLAYER_STATS} />
      </div>
      <div>
        <TopStats title="Man of the Match Leaders" label="Awards" stats={MOTM_STATS} />
      </div>
    </div>
  );
}
