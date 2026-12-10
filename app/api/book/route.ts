import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

export const runtime = 'nodejs';

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string({ required_error: 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).' }).trim().min(7, 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).').max(40, 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).').refine((value) => {
    const normalized = value.replace(/[\s().-]/g, '');
    return /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(normalized);
  }, 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).'),
  date: z.string().min(1).max(30),
  time: z.string().min(1).max(30),
  table: z.enum(['Any', 'Table A', 'Table B']),
  players: z.string().min(1).max(10),
});

export async function POST(req: Request) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const phoneIssue = parsed.error.issues.find((issue) => issue.path[0] === 'phone');
    return NextResponse.json(
      { error: phoneIssue?.message || 'Please check the booking details and try again.' },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const recipient = process.env.RFQ_TO_EMAIL || process.env.MAIL_TO || 'info@gardentowntabletennis.com';

  if (!host || !user || !password || ![465, 587].includes(port)) {
    return NextResponse.json(
      { error: 'Email notifications are not configured yet. Please book through WhatsApp.' },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
  });

  const data = parsed.data;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL || process.env.MAIL_FROM || user,
      to: recipient,
      replyTo: undefined,
      subject: 'Website table booking request',
      text: [
        'New table booking request received from the website.',
        '',
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Date: ${data.date}`,
        `Time: ${data.time}`,
        `Table: ${data.table}`,
        `Players: ${data.players}`,
      ].join('\n'),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('SMTP booking email failed:', error);
    return NextResponse.json(
      { error: 'We could not send your request right now. Please contact us on WhatsApp.' },
      { status: 502 },
    );
  }
}
