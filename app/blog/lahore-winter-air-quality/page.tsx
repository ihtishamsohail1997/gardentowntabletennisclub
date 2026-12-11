import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero } from '@/components/section';
import { SITE_CONFIG } from '@/lib/constants';

const title = 'Lahore’s Winter Smog: Keep Moving, Play Smart and Find Your Indoor Game';
const description = 'Winter air pollution can make outdoor exercise uncomfortable or risky for some people. Learn practical precautions and discover indoor table tennis at GTTTC.';
const canonical = `${SITE_CONFIG.domain}/blog/lahore-winter-air-quality`;
const heroImage = '/blog/gtttc-winter-indoors.jpg';
const heroAlt = 'Enjoy table tennis indoors at Garden Town Table Tennis Club, Lahore — stay active this winter despite outdoor smog.';

export const metadata: Metadata = {
  title: 'Lahore Winter Smog & Exercise: Indoor Table Tennis',
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'article', images: [{ url: `${SITE_CONFIG.domain}${heroImage}`, width: 1536, height: 1024, alt: heroAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`${SITE_CONFIG.domain}${heroImage}`] },
};

export default function LahoreWinterAirQuality() {
  return <main>
    <PageHero title="Lahore’s Winter Smog: Keep Moving, Play Smart" subtitle="When outdoor conditions are uncertain, finding a comfortable indoor way to stay active matters." />
    <section className="section container"><article className="article">
      <p className="post-meta">Wellbeing · Lahore · 11 December 2026</p>
      <figure style={{ margin: '0 0 2rem' }}>
        <img className="article-hero" src={heroImage} alt={heroAlt} width="1536" height="1024" style={{ marginBottom: '.6rem' }} />
        <figcaption className="muted" style={{ fontSize: '.9rem', textAlign: 'center' }}>Enjoy table tennis indoors at Garden Town Table Tennis Club</figcaption>
      </figure>
      <p className="lead">Lahore has a vibrant outdoor life—walks in the neighbourhood, cricket in the park, cycling, running and friendly games. But winter can bring days when haze and air pollution make outdoor plans less appealing. Cold mornings and evenings can add another challenge: it may be harder to warm up, and some people simply find exercising outdoors in chilly conditions uncomfortable.</p>
      <p>Air quality changes from day to day and even across neighbourhoods. During periods of elevated pollution, outdoor activity may expose people to more polluted air, especially when exercise increases breathing rate. The impact is not the same for everyone: children, older adults, pregnant people and people with asthma, heart or lung conditions may be more vulnerable. Pollution can irritate the eyes, nose and throat, trigger coughing or wheezing, and aggravate existing respiratory or cardiovascular problems.</p>

      <h2>Don’t guess—check the air before you head out</h2>
      <p>Winter air quality can be variable, and forecasts are not guarantees. Check a trusted local air-quality source and official health guidance before planning strenuous outdoor exercise. If pollution levels are high, consider postponing the outdoor workout, moving it indoors or choosing a lighter activity. Follow local advisories rather than relying on a single app reading or a view of how hazy the sky looks.</p>

      <h2>Practical precautions for outdoor play</h2>
      <ul>
        <li><strong>Check AQI and alerts:</strong> Review current readings and local advisories before leaving.</li>
        <li><strong>Reduce intensity when air is poor:</strong> Avoid hard runs, intense matches or long sessions outdoors during unhealthy conditions.</li>
        <li><strong>Choose timing and location carefully:</strong> When conditions permit, avoid busy roads and traffic-heavy routes; pollution can vary by place and time.</li>
        <li><strong>Dress for the cold:</strong> Use layers, warm up gradually and keep hands and feet comfortable.</li>
        <li><strong>Pay attention to symptoms:</strong> Stop and move to cleaner air if you develop unusual coughing, wheezing, chest tightness, dizziness or breathlessness. Seek urgent medical help for severe symptoms.</li>
        <li><strong>Use a well-fitting respirator when appropriate:</strong> A certified particulate respirator such as N95/FFP2 can reduce particle exposure in some situations, but it is not a substitute for avoiding strenuous activity in polluted air and may not suit everyone during exercise. Follow medical advice if you have a health condition.</li>
      </ul>
      <p>These are general precautions, not personal medical advice. If you have a respiratory or heart condition, ask your healthcare professional what activity levels and precautions are appropriate for you.</p>

      <h2>Keep the game going—bring it indoors</h2>
      <p>Taking care of your health does not mean giving up movement, recreation or time with friends all winter. On days when outdoor air is poor—or when the cold makes outdoor play less enjoyable—an indoor activity can be a practical alternative. Table tennis offers quick rallies, coordination, footwork and a fun social workout, without needing to play outside in the haze.</p>

      <h2>Welcome to Garden Town Table Tennis Club</h2>
      <p><strong>Garden Town Table Tennis Club (GTTTC) is an indoor table tennis venue in Garden Town, Lahore, open 24 hours a day, seven days a week.</strong> It gives friends, families, colleagues and groups a place to meet, enjoy a game and stay connected throughout the year—including winter days when outdoor plans may be uncertain.</p>
      <p>Whether you are arranging a friendly match, bringing the family for some active time together or practising with your group, you can book a table and enjoy table tennis in an indoor setting. We have two tables, refreshments and a welcoming space for casual play. Please contact us to confirm availability, current rates and any details you need before visiting.</p>
      <div className="callout"><h3>Plan an indoor game</h3><ul>
        <li><strong>Location:</strong> 39 New, Usman Block, Garden Town, Lahore, next to Rose Palace Hotel</li>
        <li><strong>Hours:</strong> Open 24/7 (booking availability should be confirmed)</li>
        <li><strong>Table rates:</strong> Table A PKR 1,200/hour; Table B PKR 1,000/hour. Off-peak discount may apply—confirm current prices.</li>
      </ul></div>
      <p>We are not a medical facility, and indoor recreation does not replace public-health guidance. Our simple message is: check conditions, listen to your body, and choose an activity setting that makes sense for the day.</p>
      <div className="cta"><p className="eyebrow">A better winter plan</p><h2>Make your next match an indoor one</h2><p>Gather your friends, family or teammates for table tennis in Garden Town.</p><div className="cta-btns"><a className="btn" href={SITE_CONFIG.whatsappLink + '?text=' + encodeURIComponent('Hi GTTTC, I would like to check availability and rates for an indoor table tennis session.')} target="_blank" rel="noopener">Check availability on WhatsApp ↗</a><Link className="btn btn-outline" href="/booking">Online booking</Link></div></div>
      <p className="muted">AQI and health information is general and educational. Conditions and recommendations can change; consult current local advisories and a qualified healthcare professional for personal guidance.</p>
    </article></section>
  </main>;
}
