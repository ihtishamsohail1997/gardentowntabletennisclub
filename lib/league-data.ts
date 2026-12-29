import { supabaseGet } from '@/lib/supabase-admin';
import type { LeagueNight, LeaguePlayer, LeagueResult } from '@/lib/league';

export async function loadLeague() {
  const [players, nights, results] = await Promise.all([
    supabaseGet<LeaguePlayer[]>('league_players?select=id,name&order=name.asc'),
    supabaseGet<LeagueNight[]>('league_nights?select=id,played_on&order=played_on.desc'),
    supabaseGet<LeagueResult[]>('league_results?select=id,night_id,player_id,stage,points'),
  ]);
  if (!players || !nights || !results) return null;
  return { players, nights, results };
}
