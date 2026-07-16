import StandingsTable from '../components/StandingsTable';
import { prisma } from '../lib/prisma';

type TeamStat = {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  group: 'A' | 'B';
}

const GROUPS = {
  A: ['Rangpur', 'Sylhet', 'Khulna', 'Barishal'],
  B: ['Dhaka', 'Rajshahi', 'Chattogram', 'Mymensingh']
};

function getGroup(team: string): 'A' | 'B' {
  if (GROUPS.A.includes(team)) return 'A';
  return 'B';
}

export default async function StandingsPage() {
  const matches = await prisma.match.findMany({
    where: { status: 'FULL_TIME' }
  });

  const stats = new Map<string, TeamStat>();

  // initialize
  [...GROUPS.A, ...GROUPS.B].forEach(team => {
    stats.set(team, {
      team, played: 0, won: 0, drawn: 0, lost: 0,
      goalsFor: 0, goalsAgainst: 0, goalDifference: 0,
      points: 0, group: getGroup(team)
    });
  });

  matches.forEach(match => {
    const home = stats.get(match.homeTeam);
    const away = stats.get(match.awayTeam);
    if (!home || !away) return;

    home.played += 1;
    away.played += 1;

    home.goalsFor += match.homeScore;
    home.goalsAgainst += match.awayScore;
    away.goalsFor += match.awayScore;
    away.goalsAgainst += match.homeScore;

    if (match.homeScore > match.awayScore) {
      home.won += 1;
      home.points += 3;
      away.lost += 1;
    } else if (match.homeScore < match.awayScore) {
      away.won += 1;
      away.points += 3;
      home.lost += 1;
    } else {
      home.drawn += 1;
      home.points += 1;
      away.drawn += 1;
      away.points += 1;
    }

    home.goalDifference = home.goalsFor - home.goalsAgainst;
    away.goalDifference = away.goalsFor - away.goalsAgainst;
  });

  const standings = Array.from(stats.values());
  standings.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });

  const groupA = standings.filter(t => t.group === 'A');
  const groupB = standings.filter(t => t.group === 'B');

  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#e8eaed] mb-2 px-1">Points Table</h2>
      <StandingsTable standings={groupA} title="Group A" />
      <StandingsTable standings={groupB} title="Group B" />
    </div>
  );
}
