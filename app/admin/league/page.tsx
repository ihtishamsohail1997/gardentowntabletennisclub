import Link from 'next/link';
import { loadLeague } from '@/lib/league-data';
import LeagueAdmin from './LeagueAdmin';

export const dynamic = 'force-dynamic';

export default async function AdminLeaguePage() {
  const league = await loadLeague();
  return (
    <main className="section container">
      <p><Link className="text-cyan" href="/admin">← Bookings dashboard</Link></p>
      <h1 className="text-3xl font-bold mt-4">Friday league</h1>
      <p className="muted mt-2">Create each Friday, add players, and record the furthest stage each player reached. The public rankings page updates from these results.</p>
      {!league ? (
        <p className="mt-4">League tables are not available. Use the Supabase secret key, not the publishable key, and run <code>supabase/league.sql</code>.</p>
      ) : (
        <LeagueAdmin players={league.players} nights={league.nights} results={league.results} />
      )}
    </main>
  );
}
