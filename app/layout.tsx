import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Script from 'next/script';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: { default: 'Garden Town Table Tennis Club | 24/7 Indoor TT in Lahore', template: '%s | GTTTC' },
  description: 'Play table tennis 24/7 in Garden Town, Lahore. ITTF-approved tables, hourly bookings, coaching and club facilities.',
  icons: { icon: '/icon.png', apple: '/apple-icon.png' },
  openGraph: { images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Garden Town Table Tennis Club' }], title: 'Garden Town Table Tennis Club', description: 'Lahore’s premier 24/7 indoor table tennis facility.', url: SITE_CONFIG.domain, siteName: 'GTTTC', type: 'website' },
};
const links = [['Home','/'],['About Us','/about'],['Book a Table','/booking'],['Facilities','/facilities'],['Coaching','/coaching'],['Memberships','/memberships'],['Policies','/policies'],['Blog','/blog'],['Contact','/contact']];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {'@context':'https://schema.org','@type':['LocalBusiness','SportsActivityLocation'],name:SITE_CONFIG.name,image:SITE_CONFIG.domain+'/gtttc-logo.png',logo:SITE_CONFIG.domain+'/gtttc-logo.png',url:SITE_CONFIG.domain,telephone:SITE_CONFIG.whatsapp,email:SITE_CONFIG.email,address:{'@type':'PostalAddress',streetAddress:'39 New, Usman Block, Garden Town',addressLocality:'Lahore',addressCountry:'PK'},openingHours:'Mo-Su 00:00-23:59',priceRange:'PKR 1,000 - PKR 1,500'};
  return <html lang="en"><body>
    {/* Google Tag Manager */}
    <Script id="gtm-loader" strategy="afterInteractive" src="https://www.googletagmanager.com/gtm.js?id=GTM-T7DK4MNC" />
    <Script id="gtm-datalayer" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });`}</Script>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <header className="site-header">
      <div className="header-top container">
        <Link href="/" className="brand" aria-label="Garden Town Table Tennis Club home"><img src="/logo-192.png" alt="Garden Town Table Tennis Club logo" width="58" height="58"/><span className="brand-text"><b>GTTTC</b><small>Garden Town Table Tennis Club</small></span></Link>
        <div className="header-contact" aria-label="Contact and social links">
          <span className="open-badge"><i aria-hidden="true"></i>Open 24/7</span>
          <a href={`tel:${SITE_CONFIG.whatsapp.replace(/\s/g, '')}`} aria-label={`Call ${SITE_CONFIG.whatsapp}`} title={`Call ${SITE_CONFIG.whatsapp}`}><span aria-hidden="true">☎</span><b>{SITE_CONFIG.whatsapp}</b></a>
          <a href={`mailto:${SITE_CONFIG.email}`} aria-label={`Email ${SITE_CONFIG.email}`} title={SITE_CONFIG.email}><span aria-hidden="true">✉</span><b>{SITE_CONFIG.email}</b></a>
          <a className="social-icon" href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a>
          <a className="social-icon" href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z"/></svg></a>
        </div>
      </div>
      <div className="menu-ribbon">
        <div className="container menu-ribbon-inner">
          <nav className="navlinks" aria-label="Main navigation">{links.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</nav>
          <Link className="btn nav-cta" href="/booking">Book Now <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </header>
    {children}
    <footer><div className="container grid grid-3">
      <div><Link href="/" className="footer-brand"><img src="/gtttc-logo.png" alt="Garden Town Table Tennis Club logo" width="140" height="140"/></Link><p><span className="open-badge"><i aria-hidden="true"></i>Open 24/7</span></p><p>Lahore’s premier 24/7 indoor table tennis facility located in Garden Town.</p><a href={SITE_CONFIG.socials.instagram}>Instagram</a> · <a href={SITE_CONFIG.socials.facebook}>Facebook</a></div>
      <div><h3 className="text-white font-bold">Explore</h3>{links.slice(0,6).map(([n,u])=><p key={u}><Link href={u}>{n}</Link></p>)}<p><Link href="/faq">FAQ</Link></p></div>
      <div><h3 className="text-white font-bold">Contact</h3><p>{SITE_CONFIG.whatsapp}</p><p>{SITE_CONFIG.email}</p><p>{SITE_CONFIG.address}</p></div>
    </div><div className="container mt-8 text-sm footer-bottom">© 2026 Garden Town Table Tennis Club. All rights reserved. · {SITE_CONFIG.parkingDisclaimer}</div></footer>
    <a className="whatsapp" href="https://wa.me/923364208861?text=Hi%20GTTTC%2C%20I%27d%20like%20to%20inquire%20about%20booking%20a%20table." aria-label="Chat on WhatsApp">WhatsApp ↗</a>
  </body></html>;
}