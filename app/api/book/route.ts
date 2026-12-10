import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';

export const runtime = 'nodejs';
const phoneMessage = 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).';
const schema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string({ required_error: phoneMessage }).trim().min(7, phoneMessage).max(40, phoneMessage).refine((value) => {
    const normalized = value.replace(/[\\s().-]/g, '');
    return /^(03\\d{9}|\\+923\\d{9}|923\\d{9})$/.test(normalized);
  }, phoneMessage),
  date: z.string().min(1).max(30),
  time: z.string().min(1).max(30),
  table: z.enum(['Any', 'Table A', 'Table B']),
  players: z.string().min(1).max(10),
});
function supabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase server environment is not configured.');
  return { url: url.replace(/\\/$/, ''), key };
}
export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const phoneIssue = parsed.error.issues.find((issue) => issue.path[0] === 'phone');
    return NextResponse.json({ error: phoneIssue?.message || 'Please check the booking details and try again.' }, { status: 400 });
  }
  const data = parsed.data;
  const bookingReference = 'GTT-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + randomBytes(3).toString('hex').toUpperCase();
  let config;
  try { config = supabaseConfig(); } catch { return NextResponse.json({ error: 'Booking storage is not configured yet. Please book through WhatsApp.' }, { status: 503 }); }
  let saved: any;
  try {
    const response = await fetch(config.url + '/rest/v1/bookings', {
      method: 'POST', headers: { apikey: config.key, Authorization: 'Bearer ' + config.key, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ booking_reference: bookingReference, ...data, status: 'pending' }),
    });
    if (!response.ok) { console.error('Supabase booking insert failed:', await response.text()); throw new Error('database insert failed'); }
    saved = (await response.json())[0];
  } catch {
    return NextResponse.json({ error: 'We could not save your booking right now. Please contact us on WhatsApp.' }, { status: 502 });
  }
  let emailSent = false;
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, password = process.env.SMTP_PASSWORD;
  const port = Number(process.env.SMTP_PORT || 465);
  const recipient = process.env.RFQ_TO_EMAIL || process.env.MAIL_TO || 'info@gardentowntabletennis.com';
  if (host && user && password && [465,587].includes(port)) {
    try {
      const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass: password } });
      await transporter.sendMail({ from: process.env.SMTP_FROM_EMAIL || process.env.MAIL_FROM || user, to: recipient, subject: 'Booking request ' + bookingReference,
        text: ['New website booking request (not yet confirmed).','', 'Booking reference: ' + bookingReference, 'Status: Pending', '', 'Name: ' + data.name, 'Phone: ' + data.phone, 'Date: ' + data.date, 'Time: ' + data.time, 'Table: ' + data.table, 'Players: ' + data.players].join('\\n') });
      emailSent = true;
    } catch (error) { console.error('SMTP booking email failed:', error); }
  }
  return NextResponse.json({ ok: true, bookingReference, status: saved?.status || 'pending', emailSent });
}