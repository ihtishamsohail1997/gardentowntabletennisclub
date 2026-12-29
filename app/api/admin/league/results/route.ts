import { NextResponse } from 'next/server';
import { z } from 'zod';
import { LEAGUE_STAGE_IDS, stagePoints, type LeagueStage } from '@/lib/league';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

const schema = z.object({
  nightId: z.number().int().positive(),
  playerId: z.number().int().positive(),
  stage: z.enum(LEAGUE_STAGE_IDS),
});

export async function PUT(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Choose a player, Friday, and stage.' }, { status: 400 });
  const client = supabaseAdmin();
  if (!client) return NextResponse.json({ error: 'Use the Supabase secret key in SUPABASE_SERVICE_ROLE_KEY, not the publishable key.' }, { status: 503 });
  const { nightId, playerId, stage } = parsed.data;
  if (stage === 'winner' || stage === 'runner_up') {
    const clash = await fetch(`${client.url}/rest/v1/league_results?night_id=eq.${nightId}&stage=eq.${stage}&player_id=neq.${playerId}&select=id`, { headers: client.headers, cache: 'no-store' });
    if (clash.ok) {
      const rows = await clash.json();
      if (rows.length) return NextResponse.json({ error: stage === 'winner' ? 'This Friday already has a winner.' : 'This Friday already has a runner-up.' }, { status: 409 });
    }
  }
  const response = await fetch(`${client.url}/rest/v1/league_results?on_conflict=night_id,player_id`, {
    method: 'POST',
    headers: { ...client.headers, Prefer: 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify({ night_id: nightId, player_id: playerId, stage, points: stagePoints(stage as LeagueStage), updated_at: new Date().toISOString() }),
  });
  if (!response.ok) {
    console.error('League result save failed:', response.status, await response.text());
    return NextResponse.json({ error: 'Could not save the result. Run supabase/league.sql and try again.' }, { status: 502 });
  }
  const [result] = await response.json();
  return NextResponse.json({ ok: true, result });
}
