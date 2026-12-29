export const LEAGUE_STAGES = [
  { id: 'group', label: 'Played group stage', points: 5 },
  { id: 'quarter', label: 'Reached quarter-final', points: 15 },
  { id: 'semi', label: 'Reached semi-final', points: 25 },
  { id: 'runner_up', label: 'Runner-up', points: 35 },
  { id: 'winner', label: 'Winner', points: 50 },
] as const;

export type LeagueStage = (typeof LEAGUE_STAGES)[number]['id'];

export const LEAGUE_STAGE_IDS = LEAGUE_STAGES.map((stage) => stage.id) as [LeagueStage, ...LeagueStage[]];

export function stagePoints(stage: LeagueStage) {
  return LEAGUE_STAGES.find((item) => item.id === stage)?.points ?? 0;
}

export function stageLabel(stage: string) {
  return LEAGUE_STAGES.find((item) => item.id === stage)?.label ?? stage;
}

export function isFriday(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const value = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(value.getTime()) && value.getUTCDay() === 5;
}

export function formatLeagueDate(date: string) {
  const value = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(value.getTime())) return date;
  return value.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export type LeaguePlayer = { id: number; name: string };
export type LeagueNight = { id: number; played_on: string };
export type LeagueResult = { id: number; night_id: number; player_id: number; stage: LeagueStage; points: number };

export type StandingRow = {
  playerId: number;
  name: string;
  points: number;
  nights: number;
  wins: number;
  bestStage: LeagueStage;
};

const stageRank: Record<LeagueStage, number> = { group: 1, quarter: 2, semi: 3, runner_up: 4, winner: 5 };

export function buildStandings(players: LeaguePlayer[], results: LeagueResult[]): StandingRow[] {
  const names = new Map(players.map((player) => [player.id, player.name]));
  const rows = new Map<number, StandingRow>();
  for (const result of results) {
    const name = names.get(result.player_id);
    if (!name) continue;
    const current = rows.get(result.player_id) ?? { playerId: result.player_id, name, points: 0, nights: 0, wins: 0, bestStage: result.stage };
    current.points += result.points;
    current.nights += 1;
    if (result.stage === 'winner') current.wins += 1;
    if (stageRank[result.stage] > stageRank[current.bestStage]) current.bestStage = result.stage;
    rows.set(result.player_id, current);
  }
  return [...rows.values()].sort((a, b) => b.points - a.points || b.wins - a.wins || a.name.localeCompare(b.name));
}
