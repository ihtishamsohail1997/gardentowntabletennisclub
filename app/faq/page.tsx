import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero } from '@/components/section';
import { SITE_CONFIG } from '@/lib/constants';

const WA_ASK = SITE_CONFIG.whatsappLink + '?text=' + encodeURIComponent('Hi GTTTC, I have a question about the club.');

const GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: 'About the club',
    items: [
      ['What is Garden Town Table Tennis Club?', 'Garden Town Table Tennis Club (GTTTC) is an indoor table tennis club in Garden Town, Lahore, with hourly table bookings, coaching, a pro shop and tea and refreshments.'],
      ['Is the club really open 24 hours?', 'Yes. We are open 24 hours a day, 7 days a week. For the smoothest experience, message us on WhatsApp before you come so we can confirm your slot.'],
      ['Where is the club located?', 'We are at 39 New, Usman Block, Garden Town, Lahore, next to Rose Palace Hotel. You can open directions from the "Get Directions" button on our website.'],
      ['Is parking available?', 'Parking is nearby, but parking safety is the player’s own responsibility, so please look after your vehicle and belongings.'],
    ],
  },
  {
    title: 'Tables and pricing',
    items: [
      ['What tables do you have?', 'Table A is a Tibhar 25mm table (ITTF approved) and Table B is a Double Circle DC-203 (18mm).'],
      ['How much does it cost per hour?', 'Table A is PKR 1,500 per hour and Table B is PKR 1,000 per hour. Please confirm current pricing when you book.'],
      ['What is the off-peak discount?', 'Book between 12 AM and 6 PM and get 20% off, which makes Table A PKR 1,200 per hour and Table B PKR 800 per hour. Peak hours are 6 PM to 12 AM.'],
      ['Which table should I choose?', 'Choose Table A for serious practice, match play and tournament preparation. Table B is a great, budget-friendly choice for beginners and relaxed games with friends.'],
      ['How many people can play at once?', 'You can book a table for 1 to 4 players, for example singles or doubles.'],
    ],
  },
  {
    title: 'Booking and payment',
    items: [
      ['How do I book a table?', 'Message us on WhatsApp or fill in the online booking request form with your name, phone number, date, time, table preference and number of players. We will contact you on WhatsApp to confirm.'],
      ['How do I pay?', `Pay via JazzCash to ${SITE_CONFIG.jazzcash} (account title: ${SITE_CONFIG.jazzcashTitle}) or NayaPay to ${SITE_CONFIG.nayapay} (account title: ${SITE_CONFIG.nayapayTitle}) and share the payment screenshot with us on WhatsApp to confirm your booking.`],
      ['Can I cancel or change my booking?', 'Please cancel at least 2 hours in advance. No-shows may forfeit future booking privileges. Message us on WhatsApp to change or cancel.'],
    ],
  },
  {
    title: 'Playing, coaching and equipment',
    items: [
      ['I am a beginner. Can I still play?', 'Of course. Many players start on Table B and move up as they improve. A few coaching sessions are a great way to learn the basics.'],
      ['Do you offer coaching?', 'Yes. Coaching is available with Zain Pervaiz, a WAPDA National Champion and South Asian Youth Games 2024 bronze medalist. Book through WhatsApp.'],
      ['Do you sell table tennis equipment?', 'Yes. Our pro shop has table tennis balls, paddles and rubber sheets. Message us on WhatsApp to ask about availability and recommendations.'],
      ['What are the rules of play?', 'No shoes on tables, wear proper sports attire, and keep food and drinks away from the tables. See our policies page for details.'],
      ['Are refreshments available?', 'Yes, tea and refreshments are available at the club.'],
    ],
  },
  {
    title: 'Events and memberships',
    items: [
      ['Can I hire the venue for a tournament or event?', 'Yes. Clubs and organisers can contact us about venue hire. A 50% deposit is required for tournament bookings. Please contact us to confirm availability.'],
      ['Do you have memberships?', 'Memberships (Bronze, Silver and Gold) are coming soon. Message us on WhatsApp and we will let you know when they launch.'],
    ],
  },
];

const DESCRIPTION = 'Answers to common questions about Garden Town Table Tennis Club in Lahore: 24/7 hours, location, table prices, off-peak discount, booking, JazzCash payment, coaching and venue hire.';

export const metadata: Metadata = {
  title: 'FAQ: Table Tennis in Garden Town, Lahore',
  description: DESCRIPTION,
  alternates: { canonical: '/faq' },
};

export default function FAQPage() {
  const all = GROUPS.flatMap(g => g.items);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: all.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Frequently asked questions" subtitle="Everything you need to know about playing at Garden Town Table Tennis Club." />
      <section className="section container">
        <div className="article">
          {GROUPS.map(g => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <div className="faq">
                {g.items.map(([q, a]) => (
                  <details key={q}><summary>{q}</summary><p>{a}</p></details>
                ))}
              </div>
            </div>
          ))}
          <div className="cta">
            <p className="eyebrow">Still have a question?</p>
            <h2>Ask us on WhatsApp</h2>
            <p>We usually reply quickly. You can also book a table straight away.</p>
            <div className="cta-btns">
              <a className="btn" href={WA_ASK} target="_blank" rel="noopener">Chat on WhatsApp ↗</a>
              <Link className="btn btn-outline" href="/booking">Book a table</Link>
              <Link className="btn btn-outline" href="/contact">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
