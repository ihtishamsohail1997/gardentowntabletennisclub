import { PageHero, Section } from '@/components/section';
import { LEAGUE_STAGES, buildStandings, formatLeagueDate, stageLabel } from '@/lib/league';
import { loadLeague } from '@/lib/league-data';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Friday League Rankings',
  description: 'Weekly Friday league results and cumulative player rankings at Garden Town Table Tennis Club.',
};

export default async function RankingsPage() {
  const league = await loadLeague();
  const standings = league ? buildStandings(league.players, league.results) : [];
  const latest = league?.nights[0];
  const names = new Map((league?.players ?? []).map((player) => [player.id, player.name]));
  const latestResults = latest && league
    ? league.results.filter((result) => result.night_id === latest.id).sort((a, b) => b.points - a.points || (names.get(a.player_id) || '').localeCompare(names.get(b.player_id) || ''))
    : [];

  return (
    <main>
      <PageHero title="Friday league rankings" subtitle="Every Friday night, players earn points for the stage they reach. The season table adds those points together." />
      <Section title="How points work" eyebrow="Weekly league">
        <div className="table-wrap">
          <table className="rank-table">
            <thead><tr><th>Result that Friday</th><th>Points</th></tr></thead>
            <tbody>
              {LEAGUE_STAGES.map((stage) => (
                <tr key={stage.id}><td>{stage.label}</td><td>{stage.points}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted mt-4">Each player receives one result per Friday: the furthest stage they reached that night. Season points are the total of every Friday they played.</p>
      </Section>
      <Section title="Season table" eyebrow="Cumulative ranking">
        {!league ? (
          <div className="card"><p className="muted">League results will appear here after each Friday night.</p></div>
        ) : standings.length === 0 ? (
          <div className="card"><p className="muted">No league results have been published yet.</p></div>
        ) : (
          <div className="table-wrap">
            <table className="rank-table">
              <thead><tr><th>Rank</th><th>Player</th><th>Fridays</th><th>Wins</th><th>Points</th></tr></thead>
              <tbody>
                {standings.map((row, index) => (
                  <tr key={row.playerId}>
                    <td>{index + 1}</td>
                    <td>{row.name}</td>
                    <td>{row.nights}</td>
                    <td>{row.wins}</td>
                    <td>{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
      {latest && (
        <Section title={formatLeagueDate(latest.played_on)} eyebrow="Latest Friday">
          {latestResults.length === 0 ? (
            <div className="card"><p className="muted">Results for this Friday have not been entered yet.</p></div>
          ) : (
            <div className="table-wrap">
              <table className="rank-table">
                <thead><tr><th>Player</th><th>Result</th><th>Points</th></tr></thead>
                <tbody>
                  {latestResults.map((result) => (
                    <tr key={result.id}>
                      <td>{names.get(result.player_id) || 'Player'}</td>
                      <td>{stageLabel(result.stage)}</td>
                      <td>{result.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>
      )}
    </main>
  );
}
