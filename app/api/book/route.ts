import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
export const runtime = 'nodejs';
const phoneMessage = 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).';
const schema = z.object({
 name:z.string().trim().min(2).max(120),
 phone:z.string({required_error:phoneMessage}).trim().min(7,phoneMessage).max(40,phoneMessage).refine(value=>{const normalized=value.replace(/[\s().-]/g,'');return /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(normalized)},phoneMessage),
 date:z.string().min(1).max(30),time:z.string().min(1).max(30),table:z.enum(['Any','Table A','Table B']),players:z.string().min(1).max(10),
});
export async function POST(req:Request){
 let body:unknown;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid request body.'},{status:400})}
 const parsed=schema.safeParse(body);if(!parsed.success){const issue=parsed.error.issues.find(i=>i.path[0]==='phone');return NextResponse.json({error:issue?.message||'Please check the booking details and try again.'},{status:400})}
 const data=parsed.data,bookingReference='GTT-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+randomBytes(3).toString('hex').toUpperCase();
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)return NextResponse.json({error:'Booking storage is not configured yet. Please book through WhatsApp.'},{status:503});
 let saved:any;
 try{const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/bookings',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({booking_reference:bookingReference,name:data.name,phone:data.phone,date:data.date,time:data.time,table:data.table,players:Number(data.players),status:'pending'})});if(!r.ok){console.error('Supabase insert failed:',await r.text());throw Error('insert failed')}saved=(await r.json())[0]}catch{return NextResponse.json({error:'We could not save your booking right now. Please contact us on WhatsApp.'},{status:502})}
 let emailSent=false;const host=process.env.SMTP_HOST,user=process.env.SMTP_USER,password=process.env.SMTP_PASSWORD,port=Number(process.env.SMTP_PORT||465),recipient=process.env.RFQ_TO_EMAIL||process.env.MAIL_TO||'info@gardentowntabletennis.com';
 if(host&&user&&password&&[465,587].includes(port)){try{const transporter=nodemailer.createTransport({host,port,secure:port===465,auth:{user,pass:password}});await transporter.sendMail({from:process.env.SMTP_FROM_EMAIL||process.env.MAIL_FROM||user,to:recipient,subject:'Booking request '+bookingReference,text:['New website booking request (not yet confirmed).','', 'Booking reference: '+bookingReference,'Status: Pending','','Name: '+data.name,'Phone: '+data.phone,'Date: '+data.date,'Time: '+data.time,'Table: '+data.table,'Players: '+data.players].join('\n')});emailSent=true}catch(error){console.error('SMTP booking email failed:',error)}}
 return NextResponse.json({ok:true,bookingReference,status:saved?.status||'pending',emailSent});
}