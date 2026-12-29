import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

const schema = z.object({ name: z.string().trim().min(2).max(80) });

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Enter a player name.' }, { status: 400 });
  const client = supabaseAdmin();
  if (!client) return NextResponse.json({ error: 'Use the Supabase secret key in SUPABASE_SERVICE_ROLE_KEY, not the publishable key.' }, { status: 503 });
  const name = parsed.data.name.replace(/\s+/g, ' ');
  const nameKey = name.toLocaleLowerCase('en');
  const existing = await fetch(`${client.url}/rest/v1/league_players?name_key=eq.${encodeURIComponent(nameKey)}&select=id,name`, { headers: client.headers, cache: 'no-store' });
  if (existing.ok) {
    const rows = await existing.json();
    if (rows[0]) return NextResponse.json({ ok: true, player: rows[0], existed: true });
  }
  const response = await fetch(`${client.url}/rest/v1/league_players`, {
    method: 'POST',
    headers: { ...client.headers, Prefer: 'return=representation' },
    body: JSON.stringify({ name, name_key: nameKey }),
  });
  if (!response.ok) {
    console.error('League player insert failed:', response.status, await response.text());
    return NextResponse.json({ error: 'Could not save the player. Run supabase/league.sql and try again.' }, { status: 502 });
  }
  const [player] = await response.json();
  return NextResponse.json({ ok: true, player, existed: false });
}

const updateSchema = z.object({ id: z.number().int().positive(), name: z.string().trim().min(2).max(80) });

export async function PATCH(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Enter a player name.' }, { status: 400 });
  const client = supabaseAdmin();
  if (!client) return NextResponse.json({ error: 'Use the Supabase secret key in SUPABASE_SERVICE_ROLE_KEY, not the publishable key.' }, { status: 503 });
  const name = parsed.data.name.replace(/\s+/g, ' ');
  const nameKey = name.toLocaleLowerCase('en');
  const existing = await fetch(`${client.url}/rest/v1/league_players?name_key=eq.${encodeURIComponent(nameKey)}&id=neq.${parsed.data.id}&select=id`, { headers: client.headers, cache: 'no-store' });
  if (existing.ok) {
    const rows = await existing.json();
    if (rows[0]) return NextResponse.json({ error: 'Another player already uses that name.' }, { status: 409 });
  }
  const response = await fetch(`${client.url}/rest/v1/league_players?id=eq.${parsed.data.id}`, {
    method: 'PATCH',
    headers: { ...client.headers, Prefer: 'return=representation' },
    body: JSON.stringify({ name, name_key: nameKey }),
  });
  if (!response.ok) {
    console.error('League player update failed:', response.status, await response.text());
    return NextResponse.json({ error: 'Could not update the player name.' }, { status: 502 });
  }
  const rows = await response.json();
  if (!rows[0]) return NextResponse.json({ error: 'Player not found.' }, { status: 404 });
  return NextResponse.json({ ok: true, player: rows[0] });
}
