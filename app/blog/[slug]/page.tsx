import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/section';
import { SITE_CONFIG } from '@/lib/constants';

const SLUG = '24-7-table-tennis-garden-town-lahore';
const TITLE = 'Looking for 24/7 Table Tennis in Lahore? Visit Garden Town Table Tennis Club';
const DESCRIPTION =
  'Your guide to 24/7 table tennis in Garden Town, Lahore: ITTF-approved Tibhar table, hourly rates, off-peak discount, beginner tips, health benefits and how to book.';
const IMAGE = '/blog/24-7-table-tennis-lahore-hero.jpg';
const WA_BOOK = SITE_CONFIG.whatsappLink + '?text=' + encodeURIComponent("Hi GTTTC, I read your blog and I'd like to book a table. Date: [ ], Time: [ ], Table: A or B.");

const FAQ = [
  ['Is Garden Town Table Tennis Club really open 24 hours?', 'Yes. The club is open 24 hours a day, 7 days a week, so you can book an early-morning, afternoon or late-night session. Contact us on WhatsApp to confirm your slot.'],
  ['Where is the club located?', 'We are at 39 New, Usman Block, Garden Town, Lahore, next to Rose Palace Hotel.'],
  ['How much does it cost to play?', 'Table A (Tibhar 25mm, ITTF approved) is PKR 1,500 per hour and Table B (Double Circle DC-203, 18mm) is PKR 1,000 per hour. Off-peak hours from 3 AM to 3 PM get 10% off. Please confirm current pricing when you book.'],
  ['Can beginners play at the club?', 'Absolutely. Many players start with casual games on Table B and move to Table A as they improve. Coaching is also available with Zain Pervaiz.'],
  ['How do I pay for a booking?', 'Send your booking request by WhatsApp or the online form. To confirm your slot, pay via JazzCash or NayaPay and share the screenshot with us on WhatsApp.'],
  ['Do you sell equipment?', 'Yes. Our pro shop has balls, paddles and rubber sheets. Message us on WhatsApp to ask about availability.'],
];

export function generateStaticParams() {
  return [{ slug: SLUG }];
}

export const metadata: Metadata = {
  title: '24/7 Table Tennis in Garden Town, Lahore: Complete Guide',
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_CONFIG.domain}/blog/${SLUG}`, type: 'article', images: [{ url: IMAGE, width: 1200, height: 630, alt: 'Table tennis table at Garden Town Table Tennis Club, Lahore' }] },
};

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== SLUG) notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: TITLE, description: DESCRIPTION,
      image: SITE_CONFIG.domain + IMAGE, datePublished: '2026-12-10', dateModified: '2026-12-10',
      author: { '@type': 'Organization', name: SITE_CONFIG.name },
      publisher: { '@type': 'Organization', name: SITE_CONFIG.name, logo: { '@type': 'ImageObject', url: SITE_CONFIG.domain + '/gtttc-logo.png' } },
      mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${SLUG}`,
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Looking for 24/7 Table Tennis in Lahore?" subtitle="Visit Garden Town Table Tennis Club" />
      <section className="section container">
        <article className="article">
          <p className="post-meta">Club guide · Lahore · 10 December 2026 · 6 min read</p>
          <img className="article-hero" src={IMAGE} alt="Table tennis table with a glowing ball at Garden Town Table Tennis Club, Lahore" width="1200" height="630" />

          <p className="lead">If you have ever tried to find a proper table tennis table in Lahore late in the evening, you know how hard it can be. Many venues close early, and good tables are rare. <strong>Garden Town Table Tennis Club (GTTTC)</strong> was set up to change that: an indoor club in Garden Town that is open around the clock, every day of the week.</p>

          <div className="callout">
            <h3>At a glance</h3>
            <ul>
              <li><strong>Where:</strong> 39 New, Usman Block, Garden Town, Lahore (next to Rose Palace Hotel)</li>
              <li><strong>Hours:</strong> Open 24 hours, 7 days a week</li>
              <li><strong>Tables:</strong> Table A, Tibhar 25mm (ITTF approved) · Table B, Double Circle DC-203 (18mm)</li>
              <li><strong>Rates:</strong> PKR 1,500/hr (A) · PKR 1,000/hr (B) · 10% off from 3 AM to 3 PM</li>
              <li><strong>Extras:</strong> Tea and refreshments, pro shop, coaching by Zain Pervaiz</li>
            </ul>
          </div>

          <h2>Why 24/7 table tennis matters in Lahore</h2>
          <p>Lahore is a city that never really sleeps. Students finish classes late, office workers leave after rush hour, and many people simply prefer to be active when the day cools down. During the long, hot summers, playing indoors is far more comfortable than being outside, and an indoor table is not affected by weather at all.</p>
          <p>A club that is open all day and night means you do not have to fit your game around someone else&rsquo;s timetable. Book a one-hour slot at 3 AM or 3 PM, on a Monday or a Sunday, and the table will be ready for you.</p>

          <h2>About Garden Town, Lahore</h2>
          <p>Garden Town is a well-known residential neighbourhood in Lahore, with its blocks, markets, cafes and hotels all close together. That makes it a convenient meeting point for friends, family and teammates coming from different parts of the city.</p>
          <p>You will find our club at <strong>39 New, Usman Block</strong>, right next to <strong>Rose Palace Hotel</strong>, which is a handy landmark if you are visiting for the first time. Parking safety is the player&rsquo;s own responsibility, so please take care of your vehicle and belongings.</p>

          <h2>Our tables: Table A and Table B</h2>
          <p>We offer two tables so that you can pick what suits your level and budget.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th></th><th>Table A</th><th>Table B</th></tr></thead>
              <tbody>
                <tr><td>Model</td><td>Tibhar 25mm</td><td>Double Circle DC-203</td></tr>
                <tr><td>Thickness</td><td>25mm</td><td>18mm</td></tr>
                <tr><td>Level</td><td>ITTF approved, tournament-grade</td><td>Training and casual play</td></tr>
                <tr><td>Standard rate</td><td>PKR 1,500 / hour</td><td>PKR 1,000 / hour</td></tr>
                <tr><td>Off-peak (3 AM to 3 PM)</td><td>PKR 1,350 / hour</td><td>PKR 900 / hour</td></tr>
              </tbody>
            </table>
          </div>
          <p>An ITTF-approved table gives a true, consistent bounce, which matters if you are practising serves, spin and fast rallies or preparing for a tournament. Table B is a reliable, budget-friendly choice for relaxed games with friends and for beginners finding their feet.</p>

          <h2>Save 10% with off-peak hours</h2>
          <p>Peak hours at the club run from <strong>3 PM to 3 AM</strong>. Book between <strong>3 AM and 3 PM</strong> and you get <strong>10% off</strong>. That brings Table A down to PKR 1,350 per hour and Table B to PKR 900 per hour. If your schedule is flexible, daytime and early-morning sessions are the best value. Please confirm the current pricing and availability when you book.</p>

          <h2>Table tennis basics: what to know before you play</h2>
          <p>Table tennis (also called ping pong) is one of the easiest racket sports to start and one of the hardest to master. These are the essentials:</p>
          <img className="article-img" src="/blog/table-tennis-table-dimensions.svg" alt="Diagram of a standard table tennis table: 2.74 metres long, 1.525 metres wide, 76 centimetres high, with a 15.25 centimetre net" width="900" height="460" loading="lazy" />
          <ul>
            <li><strong>The table:</strong> 2.74 m long, 1.525 m wide, with the playing surface 76 cm above the floor. The net is 15.25 cm high.</li>
            <li><strong>The ball:</strong> Modern competition balls are 40mm plastic balls.</li>
            <li><strong>Scoring:</strong> Matches are played to 11 points, and you must win by 2. Games are usually best of five or best of seven.</li>
            <li><strong>Serving:</strong> Players change server every 2 points. The serve must be tossed up at least 16 cm and struck so that it bounces on your side first and then on your opponent&rsquo;s side.</li>
            <li><strong>Equipment:</strong> A blade with rubber on each side, a comfortable pair of indoor shoes and light sports clothing.</li>
          </ul>

          <h2>Health and fitness benefits</h2>
          <p>Table tennis is easy on the joints, yet it keeps your heart rate up and your mind sharp. Regular players commonly find it helps with:</p>
          <ul>
            <li><strong>Hand-eye coordination and reflexes:</strong> The ball moves fast and every shot needs a quick decision.</li>
            <li><strong>Balance and footwork:</strong> Short, quick steps keep you ready for the next ball.</li>
            <li><strong>Stamina and light cardio:</strong> Long rallies add up to a solid workout without heavy impact.</li>
            <li><strong>Focus and stress relief:</strong> Concentrating on the ball is a great way to switch off from work or study.</li>
            <li><strong>Social connection:</strong> It is a game for all ages, from teenagers to grandparents.</li>
          </ul>

          <h2>Tips for beginners</h2>
          <ol>
            <li><strong>Start with the grip.</strong> A relaxed shake-hand grip is the easiest place to begin.</li>
            <li><strong>Master the basics first.</strong> Forehand and backhand pushes, then drives, before you try heavy spin.</li>
            <li><strong>Watch the ball, not your opponent.</strong> Contact point and timing matter more than power.</li>
            <li><strong>Practise serves.</strong> Serving is the one part of the game you fully control.</li>
            <li><strong>Take a lesson.</strong> A few coaching sessions will save you months of bad habits. Our coach <strong>Zain Pervaiz</strong>, a WAPDA National Champion and South Asian Youth Games 2024 bronze medalist, offers sessions at the club.</li>
          </ol>

          <h2>More than just a table</h2>
          <p>After a few games, relax with tea and refreshments at the club. If you need new gear, our pro shop has balls, paddles and rubber sheets, and we can advise you on what suits your level. Clubs and organisers can also get in touch with us about <Link href="/coaching">venue hire for tournaments and events</Link>.</p>

          <h2>How to book your table</h2>
          <ol>
            <li>Choose your date, time and table (A or B).</li>
            <li>Send us a request by <a href={WA_BOOK} target="_blank" rel="noopener">WhatsApp</a> or use the <Link href="/booking">online booking form</Link>.</li>
            <li>We will contact you on WhatsApp to confirm availability.</li>
            <li>Pay via JazzCash ({SITE_CONFIG.jazzcash}, account title: {SITE_CONFIG.jazzcashTitle}) or NayaPay ({SITE_CONFIG.nayapay}, account title: {SITE_CONFIG.nayapayTitle}) and share the screenshot on WhatsApp to confirm your slot.</li>
          </ol>

          <h2>Frequently asked questions</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>

          <div className="cta">
            <p className="eyebrow">Ready to play?</p>
            <h2>Book your table at Garden Town Table Tennis Club</h2>
            <p>Open 24/7 in Garden Town, Lahore. Pick a slot, grab your paddle and let&rsquo;s play.</p>
            <div className="cta-btns">
              <a className="btn" href={WA_BOOK} target="_blank" rel="noopener">Book via WhatsApp ↗</a>
              <Link className="btn btn-outline" href="/booking">Online booking form</Link>
              <a className="btn btn-outline" href="https://maps.google.com/?q=39+New+Usman+Block+Garden+Town+Lahore" target="_blank" rel="noopener">Get directions</a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
