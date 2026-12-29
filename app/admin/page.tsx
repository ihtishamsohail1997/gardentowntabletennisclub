import Link from 'next/link';
import BookingsTable from './BookingsTable';
export const dynamic='force-dynamic';
export default async function AdminBookings(){
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return <main className="section container"><h1 className="text-3xl font-bold">Bookings dashboard</h1><p><Link className="text-cyan" href="/admin/league">Friday league →</Link></p><p>Supabase environment variables are missing.</p></main>;
 const r=await fetch(url.replace(/\/$/,'')+'/rest/v1/bookings?select=*&order=created_at.desc&limit=500',{headers:{apikey:key,...(key.startsWith('sb_')?{}:{Authorization:'Bearer '+key})},cache:'no-store'});
 if(!r.ok)return <main className="section container"><h1 className="text-3xl font-bold">Bookings dashboard</h1><p>Could not load bookings. Verify the Supabase SQL setup and credentials.</p></main>;
 const bookings=await r.json();
 return <main className="section container"><h1 className="text-3xl font-bold">Booking dashboard</h1><p className="mt-2"><Link className="text-cyan" href="/admin/league">Friday league →</Link></p><p className="muted mt-2">Showing latest {bookings.length} booking records.</p><BookingsTable bookings={bookings}/></main>;
}
