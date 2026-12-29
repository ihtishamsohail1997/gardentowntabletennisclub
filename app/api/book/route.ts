import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
export const runtime = 'nodejs';
const phoneMessage = 'Enter a valid Pakistani mobile number (e.g. 03XXXXXXXXX or +923XXXXXXXXX).';
const schema = z.object({
 name:z.string().trim().min(2).max(120),
 phone:z.string({error:phoneMessage}).trim().min(7,{error:phoneMessage}).max(40,{error:phoneMessage}).refine(value=>{const normalized=value.replace(/[\s().-]/g,'');return /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(normalized)},{error:phoneMessage}),
 date:z.string().min(1).max(30),time:z.string().min(1).max(30),table:z.enum(['Any','Table A','Table B']),hours:z.string().regex(/^\d{1,2}$/).refine(v=>Number(v)>=1&&Number(v)<=12).optional(),players:z.string().min(1).max(10),
});
export async function POST(req:Request){
 let body:unknown;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid request body.'},{status:400})}
 const parsed=schema.safeParse(body);if(!parsed.success){const issue=parsed.error.issues.find(i=>i.path[0]==='phone');return NextResponse.json({error:issue?.message||'Please check the booking details and try again.'},{status:400})}
 const data=parsed.data,bookingReference='GTT-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+randomBytes(3).toString('hex').toUpperCase();
 const url=(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||'').trim(),key=(process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_SECRET_KEY||'').trim();if(!url||!key)return NextResponse.json({error:'Booking storage is not configured yet. Please book through WhatsApp.'},{status:503});
 let saved:any;
 try{const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/bookings',{method:'POST',headers:{apikey:key,...(key.startsWith('sb_')?{}:{Authorization:'Bearer '+key}),'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({booking_reference:bookingReference,name:data.name,phone:data.phone,date:data.date,time:data.time,table:data.table,hours:Number(data.hours||'1'),players:Number(data.players),status:'pending'})});if(!r.ok){console.error('Supabase insert failed: status',r.status,await r.text());throw Error('insert failed')}saved=(await r.json())[0]}catch{return NextResponse.json({error:'We could not save your booking right now. Please contact us on WhatsApp.'},{status:502})}
 let emailSent=false;const host=process.env.SMTP_HOST,user=process.env.SMTP_USER,password=process.env.SMTP_PASSWORD,port=Number(process.env.SMTP_PORT||465),recipient=process.env.RFQ_TO_EMAIL||process.env.MAIL_TO||'info@gardentowntabletennis.com';
 if(host&&user&&password&&[465,587].includes(port)){try{const transporter=nodemailer.createTransport({host,port,secure:port===465,auth:{user,pass:password}});await transporter.sendMail(buildEmail(data,bookingReference,process.env.SMTP_FROM_EMAIL||process.env.MAIL_FROM||user,recipient));emailSent=true}catch(error){console.error('SMTP booking email failed:',error)}}
 return NextResponse.json({ok:true,bookingReference,status:saved?.status||'pending',emailSent});
}

type BookingData={name:string;phone:string;date:string;time:string;table:string;hours?:string;players:string};

function buildEmail(data:BookingData,ref:string,fromAddress:string,to:string){
  const e=escapeHtml;
  const hours=Math.max(1,Number(data.hours||'1')||1);
  const when=formatWhen(data.date,data.time,hours);
  const rate=estimateRate(data.table,data.time,hours);
  const cleanPhone=data.phone.replace(/[\s().-]/g,'');
  const digits=cleanPhone.replace(/^\+/,'');
  const waNumber=digits.startsWith('92')?digits:'92'+digits.replace(/^0/,'');
  const waText=`Hi ${data.name}, this is Garden Town Table Tennis Club about your booking ${ref} (${when.text}, ${hours} ${hours===1?'hour':'hours'}, ${data.table}). `;
  const waLink=`https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;
  const rows:[string,string][]=[
    ['Booking ref',ref],['Status','Pending'],['Name',data.name],['Phone',data.phone],
    ['Date',when.date],['Time',when.time],['Table',data.table],['Hours booked',`${hours} ${hours===1?'hour':'hours'}`],['Players',data.players],['Rate',rate],
    ['Received',new Date().toLocaleString('en-GB',{timeZone:'Asia/Karachi',dateStyle:'medium',timeStyle:'short'})+' (PKT)'],
  ];
  const text=[`NEW BOOKING REQUEST ${ref}`,'',...rows.map(([k,v])=>`${k}: ${v}`),'',`Reply to customer on WhatsApp: ${waLink}`,'Confirm the slot after the customer sends the JazzCash or NayaPay payment screenshot.'].join('\n');
  const html=`<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#10203f">
<div style="background:#040c26;color:#fff;padding:18px 22px;border-radius:12px 12px 0 0">
<div style="font-size:12px;letter-spacing:.12em;color:#7cc8ff;text-transform:uppercase">Garden Town Table Tennis Club</div>
<div style="font-size:20px;font-weight:700;margin-top:4px">New booking request</div>
<div style="margin-top:6px;font-size:14px">Ref <strong>${e(ref)}</strong> &middot; <span style="background:#f5b301;color:#222;padding:2px 8px;border-radius:99px;font-size:12px;font-weight:700">PENDING</span></div></div>
<table style="width:100%;border-collapse:collapse;border:1px solid #d9e2f1;border-top:0">
${rows.map(([k,v])=>`<tr><td style="padding:10px 14px;background:#f4f7fc;border-bottom:1px solid #e3eaf6;width:130px;font-weight:700;font-size:13px">${e(k)}</td><td style="padding:10px 14px;border-bottom:1px solid #e3eaf6;font-size:14px">${e(v)}</td></tr>`).join('')}
</table>
<div style="padding:18px 0">
<a href="${e(waLink)}" style="background:#25D366;color:#06210f;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:10px;display:inline-block;margin-right:8px">Reply on WhatsApp</a>
<a href="tel:${e(cleanPhone)}" style="background:#1f9bf2;color:#04121f;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:10px;display:inline-block">Call customer</a></div>
<p style="font-size:12px;color:#5b6b8c">Confirm the slot after the customer sends the JazzCash or NayaPay payment screenshot. Rates shown are estimates based on the standard price list.</p></div>`;
  return {from:`"GTTTC Bookings" <${fromAddress}>`,to,subject:`Booking ${ref}: ${data.name} · ${when.short} · ${hours}h · ${data.table}`,text,html};
}

function escapeHtml(v:string){return v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

function hourLabel(h:number){return `${h%12===0?12:h%12}:00 ${h%24<12?'AM':'PM'}`}

function formatWhen(date:string,time:string,hours=1){
  const dt=new Date(`${date}T00:00:00`);const valid=!isNaN(dt.getTime());
  const day=valid?dt.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):date;
  const short=valid?dt.toLocaleDateString('en-GB',{day:'numeric',month:'short'}):date;
  const h=parseInt(time.split(':')[0],10);
  const t=isNaN(h)?time:`${hourLabel(h)} to ${hourLabel(h+hours)}`;
  return {date:day,time:t,short:`${short} ${isNaN(h)?time:hourLabel(h).replace(':00','').replace(' ','')}`,text:`${day}, ${t}`};
}

function estimateRate(table:string,time:string,hours=1){
  const h=parseInt(time.split(':')[0],10);
  const f=(n:number)=>n.toLocaleString('en-US');
  // Each booked hour is priced on its own: hours starting 3 AM to 2 PM are off-peak (10% off); hours starting 3 PM to 2 AM are peak.
  const total=(peak:number,off:number)=>{let t=0,offHours=0;for(let i=0;i<hours;i++){const hh=(h+i)%24;const isOff=!isNaN(h)&&hh>=3&&hh<15;if(isOff)offHours++;t+=isOff?off:peak}return {t,offHours}};
  const A=total(1500,1350),B=total(1000,900);
  const note=isNaN(h)?'standard rate':A.offHours===hours?'off-peak, 10% off':A.offHours===0?'peak':'mixed peak and off-peak';
  if(table==='Table A')return `PKR ${f(A.t)} total for ${hours} hr (${note})`;
  if(table==='Table B')return `PKR ${f(B.t)} total for ${hours} hr (${note})`;
  return `Table A PKR ${f(A.t)} · Table B PKR ${f(B.t)} total for ${hours} hr (${note})`;
}
