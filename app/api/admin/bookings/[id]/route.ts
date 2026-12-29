import {NextResponse} from 'next/server';
import {z} from 'zod';
export const runtime='nodejs';
const schema=z.object({status:z.enum(['pending','confirmed','paid','cancelled'])});
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){
 let body:unknown;try{body=await request.json()}catch{return NextResponse.json({error:'Invalid request body.'},{status:400})}
 const parsed=schema.safeParse(body);if(!parsed.success)return NextResponse.json({error:'Invalid status.'},{status:400});
 const {id}=await params;
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)return NextResponse.json({error:'Database not configured.'},{status:503});
 const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/bookings?id=eq.'+encodeURIComponent(id),{method:'PATCH',headers:{apikey:key,...(key.startsWith('sb_')?{}:{Authorization:'Bearer '+key}),'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({status:parsed.data.status,updated_at:new Date().toISOString()})});
 if(!r.ok){console.error(await r.text());return NextResponse.json({error:'Could not update booking.'},{status:502})}
 return NextResponse.json({ok:true});
}
