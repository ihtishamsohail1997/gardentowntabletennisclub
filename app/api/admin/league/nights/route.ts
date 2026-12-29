import { NextResponse } from 'next/server';
import { z } from 'zod';
import { isFriday } from '@/lib/league';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

const schema = z.object({ playedOn: z.string().refine(isFriday, 'Choose a Friday date.') });

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Choose a Friday date.' }, { status: 400 });
  const client = supabaseAdmin();
  if (!client) return NextResponse.json({ error: 'Use the Supabase secret key in SUPABASE_SERVICE_ROLE_KEY, not the publishable key.' }, { status: 503 });
  const response = await fetch(`${client.url}/rest/v1/league_nights`, {
    method: 'POST',
    headers: { ...client.headers, Prefer: 'return=representation' },
    body: JSON.stringify({ played_on: parsed.data.playedOn }),
  });
  if (response.status === 409) return NextResponse.json({ error: 'That Friday is already on the league calendar.' }, { status: 409 });
  if (!response.ok) {
    console.error('League night insert failed:', response.status, await response.text());
    return NextResponse.json({ error: 'Could not save the Friday league night. Run supabase/league.sql and try again.' }, { status: 502 });
  }
  const [night] = await response.json();
  return NextResponse.json({ ok: true, night });
}
