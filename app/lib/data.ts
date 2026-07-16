import { Match, Standing, PlayerStat } from './types';

export const TEAMS = [
  'Sylhet',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Chattogram',
  'Dhaka',
  'Rajshahi'
];

export const MATCHES: Match[] = [
  {
    id: '1',
    date: '16 July 2026',
    time: '4:00 PM',
    homeTeam: 'Rangpur',
    awayTeam: 'Sylhet',
    status: 'SCHEDULED',
  },
  {
    id: '2',
    date: '17 July 2026',
    time: '3:30 PM',
    homeTeam: 'Khulna',
    awayTeam: 'Barishal',
    status: 'SCHEDULED',
  },
  {
    id: '3',
    date: '17 July 2026',
    time: '4:30 PM',
    homeTeam: 'Mymensingh',
    awayTeam: 'Rajshahi',
    status: 'SCHEDULED',
  },
  {
    id: '4',
    date: '19 July 2026',
    time: '3:30 PM',
    homeTeam: 'Sylhet',
    awayTeam: 'Barishal',
    status: 'SCHEDULED',
  },
  {
    id: '5',
    date: '19 July 2026',
    time: '4:30 PM',
    homeTeam: 'Dhaka',
    awayTeam: 'Rajshahi',
    status: 'SCHEDULED',
  },
  {
    id: '6',
    date: '20 July 2026',
    time: '3:30 PM',
    homeTeam: 'Rangpur',
    awayTeam: 'Khulna',
    status: 'SCHEDULED',
  },
  {
    id: '7',
    date: '20 July 2026',
    time: '4:30 PM',
    homeTeam: 'Chattogram',
    awayTeam: 'Mymensingh',
    status: 'SCHEDULED',
  },
  {
    id: '8',
    date: '21 July 2026',
    time: '3:30 PM',
    homeTeam: 'Rangpur',
    awayTeam: 'Barishal',
    status: 'SCHEDULED',
  },
  {
    id: '9',
    date: '21 July 2026',
    time: '4:30 PM',
    homeTeam: 'Sylhet',
    awayTeam: 'Khulna',
    status: 'SCHEDULED',
  },
  {
    id: '10',
    date: '22 July 2026',
    time: '3:30 PM',
    homeTeam: 'Mymensingh',
    awayTeam: 'Dhaka',
    status: 'SCHEDULED',
  },
  {
    id: '11',
    date: '22 July 2026',
    time: '4:30 PM',
    homeTeam: 'Chattogram',
    awayTeam: 'Rajshahi',
    status: 'SCHEDULED',
  },
  {
    id: '12',
    date: '23 July 2026',
    time: '4:30 PM',
    homeTeam: 'Dhaka',
    awayTeam: 'Chattogram',
    status: 'SCHEDULED',
  },
  {
    id: '13',
    date: 'TBD',
    time: 'TBD',
    homeTeam: 'TBD',
    awayTeam: 'TBD',
    status: 'SCHEDULED',
  },
  {
    id: '14',
    date: 'TBD',
    time: 'TBD',
    homeTeam: 'TBD',
    awayTeam: 'TBD',
    status: 'SCHEDULED',
  },
  {
    id: '15',
    date: 'TBD',
    time: 'TBD',
    homeTeam: 'TBD',
    awayTeam: 'TBD',
    status: 'SCHEDULED',
  }
];

export const STANDINGS: Standing[] = [
  { team: 'Sylhet', group: 'A', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Khulna', group: 'A', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Barishal', group: 'A', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Rangpur', group: 'A', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Mymensingh', group: 'B', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Chattogram', group: 'B', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Dhaka', group: 'B', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
  { team: 'Rajshahi', group: 'B', played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0 },
];

export const PLAYER_STATS: PlayerStat[] = [];
