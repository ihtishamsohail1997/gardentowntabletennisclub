'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LEAGUE_STAGES, formatLeagueDate, stageLabel, type LeagueNight, type LeaguePlayer, type LeagueResult, type LeagueStage } from '@/lib/league';

export default function LeagueAdmin({ players, nights, results }: { players: LeaguePlayer[]; nights: LeagueNight[]; results: LeagueResult[] }) {
  const router = useRouter();
  const [nightId, setNightId] = useState(nights[0]?.id ?? 0);
  const [playedOn, setPlayedOn] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [editedNames, setEditedNames] = useState<Record<number, string>>({});
  const [message, setMessage] = useState('');
  const nightResults = useMemo(() => new Map(results.filter((result) => result.night_id === nightId).map((result) => [result.player_id, result])), [results, nightId]);

  async function send(url: string, method: string, body: object) {
    setMessage('Saving…');
    const response = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Save failed');
    return data;
  }

  async function createNight(event: React.FormEvent) {
    event.preventDefault();
    try {
      const data = await send('/api/admin/league/nights', 'POST', { playedOn });
      setNightId(data.night.id);
      setPlayedOn('');
      setMessage(`Friday ${formatLeagueDate(data.night.played_on)} is ready.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save the Friday.');
    }
  }

  async function addPlayer(event: React.FormEvent) {
    event.preventDefault();
    try {
      const data = await send('/api/admin/league/players', 'POST', { name: playerName });
      setPlayerName('');
      setMessage(data.existed ? `${data.player.name} is already on the player list.` : `${data.player.name} added.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save the player.');
    }
  }

  async function renamePlayer(player: LeaguePlayer) {
    const name = (editedNames[player.id] ?? player.name).trim();
    if (name === player.name) {
      setMessage('That name is already saved.');
      return;
    }
    try {
      const data = await send('/api/admin/league/players', 'PATCH', { id: player.id, name });
      setEditedNames((current) => ({ ...current, [player.id]: data.player.name }));
      setMessage(`${data.player.name} updated.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not update the player name.');
    }
  }

  async function saveStage(playerId: number, stage: LeagueStage) {
    if (!nightId) {
      setMessage('Create a Friday league night first.');
      return;
    }
    try {
      await send('/api/admin/league/results', 'PUT', { nightId, playerId, stage });
      setMessage('Result saved. Season points updated.');
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save the result.');
    }
  }

  return (
    <div className="grid mt-6">
      <p role="status" className="muted">{message}</p>
      <div className="grid grid-2">
        <form className="card grid" onSubmit={createNight}>
          <h2 className="text-2xl font-bold">Add a Friday</h2>
          <label>League date<input required type="date" value={playedOn} onChange={(event) => setPlayedOn(event.target.value)} /></label>
          <button className="btn" type="submit">Create Friday night</button>
        </form>
        <form className="card grid" onSubmit={addPlayer}>
          <h2 className="text-2xl font-bold">Add a player</h2>
          <label>Player name<input required value={playerName} onChange={(event) => setPlayerName(event.target.value)} /></label>
          <button className="btn" type="submit">Save player</button>
        </form>
      </div>
      <div className="card grid">
        <h2 className="text-2xl font-bold">Enter results</h2>
        <label>Friday
          <select value={nightId || ''} onChange={(event) => setNightId(Number(event.target.value))}>
            <option value="">Choose a Friday</option>
            {nights.map((night) => <option key={night.id} value={night.id}>{formatLeagueDate(night.played_on)}</option>)}
          </select>
        </label>
        {players.length === 0 ? <p className="muted">Add players before entering results.</p> : (
          <div className="table-wrap">
            <table className="rank-table">
              <thead><tr><th>Player</th><th>Furthest stage</th><th>Points</th></tr></thead>
              <tbody>
                {players.map((player) => {
                  const result = nightResults.get(player.id);
                  const draftName = editedNames[player.id] ?? player.name;
                  return (
                    <tr key={player.id}>
                      <td>
                        <div className="flex gap-2 flex-wrap items-center">
                          <input aria-label={`Name for ${player.name}`} value={draftName} onChange={(event) => setEditedNames((current) => ({ ...current, [player.id]: event.target.value }))} />
                          <button className="btn btn-outline" type="button" onClick={() => renamePlayer(player)}>Save name</button>
                        </div>
                      </td>
                      <td>
                        <select aria-label={`Stage for ${player.name}`} value={result?.stage || ''} onChange={(event) => saveStage(player.id, event.target.value as LeagueStage)}>
                          <option value="">Not entered</option>
                          {LEAGUE_STAGES.map((stage) => <option key={stage.id} value={stage.id}>{stage.label} · {stage.points}</option>)}
                        </select>
                      </td>
                      <td>{result ? `${result.points} · ${stageLabel(result.stage)}` : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
