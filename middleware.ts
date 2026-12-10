import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
export function middleware(request: NextRequest) {
  const username=process.env.ADMIN_USERNAME,password=process.env.ADMIN_PASSWORD;
  if(!username||!password)return new NextResponse('Admin access is not configured.',{status:503});
  const header=request.headers.get('authorization')||'';
  const token=header.startsWith('Basic ')?header.slice(6):'';
  let supplied='';try{supplied=Buffer.from(token,'base64').toString('utf8')}catch{}
  const a=Buffer.from(supplied),b=Buffer.from(username+':'+password);
  if(a.length!==b.length||!timingSafeEqual(a,b))return new NextResponse('Authentication required',{status:401,headers:{'WWW-Authenticate':'Basic realm="GTTTC Admin", charset="UTF-8"'}});
  return NextResponse.next();
}
export const config={matcher:['/admin/:path*','/api/admin/:path*']};
