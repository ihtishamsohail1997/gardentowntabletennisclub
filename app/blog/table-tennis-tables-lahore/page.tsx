import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/section';
import { SITE_CONFIG } from '@/lib/constants';

const title = 'Table Tennis Tables Explained: Specs, Types & Brands in Lahore';
const description = 'Learn standard table tennis table dimensions, playing-surface thickness, indoor and outdoor table types, and leading brands. Discover TIBHAR and Double Circle tables at GTTTC in Garden Town, Lahore.';
const canonical = `${SITE_CONFIG.domain}/blog/table-tennis-tables-lahore`;
const heroImage = '/blog/table-tennis-tables-lahore-banner.jpg';
const heroAlt = 'Table tennis tables explained – specifications, types and brands at Garden Town Table Tennis Club, Lahore.';
const heroWidth = 1672;
const heroHeight = 941;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'table tennis Lahore',
    'table tennis in Lahore',
    'table tennis club Lahore',
    'indoor table tennis Lahore',
    'table tennis tables Lahore',
    'TIBHAR table Lahore',
    'Double Circle table tennis',
    'Garden Town table tennis',
  ],
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    type: 'article',
    images: [{ url: `${SITE_CONFIG.domain}${heroImage}`, width: heroWidth, height: heroHeight, alt: heroAlt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: `${SITE_CONFIG.domain}${heroImage}`, alt: heroAlt }] },
};

export default function TableTennisTablesLahore() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: `${SITE_CONFIG.domain}${heroImage}`,
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    author: { '@type': 'Organization', name: SITE_CONFIG.name },
    publisher: { '@type': 'Organization', name: SITE_CONFIG.name, logo: { '@type': 'ImageObject', url: `${SITE_CONFIG.domain}/gtttc-logo.png` } },
    mainEntityOfPage: canonical,
    about: ['Table tennis tables', 'Table tennis in Lahore', 'TIBHAR', 'Double Circle'],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Table Tennis Tables Explained" subtitle="Specifications, types and brands — and the tables you can play on at GTTTC, Lahore." />
      <section className="section container">
        <article className="article">
          <p className="post-meta">Equipment guide · Table tennis Lahore · 20 December 2026</p>
          <figure style={{ margin: '0 0 2rem' }}>
            <Image className="article-hero" src={heroImage} alt={heroAlt} width={heroWidth} height={heroHeight} priority unoptimized sizes="(max-width: 900px) 100vw, 900px" />
            <figcaption className="muted" style={{ fontSize: '.9rem', textAlign: 'center' }}>A good table is the foundation of a great game at Garden Town Table Tennis Club.</figcaption>
          </figure>

          <p className="lead">When people search for <strong>table tennis in Lahore</strong>, they are often looking for more than a place to play. They want to know what kind of tables are available, whether the bounce is consistent, and whether the venue suits casual games or serious practice. The table itself makes a real difference. This guide explains the standard specifications, common table types and well-known brands — and introduces the two tables available at <strong>Garden Town Table Tennis Club (GTTTC)</strong> in Garden Town, Lahore.</p>

          <h2>What is a table tennis table?</h2>
          <p>A table tennis table is a flat, rectangular playing surface divided into two halves by a net. Players use paddles (also called bats or rackets) to hit a lightweight ball over the net. The surface needs to provide a predictable bounce so players can control placement, speed and spin.</p>
          <p>Tables may look similar, but their playing surfaces, thickness, frame construction, legs and mobility systems can differ. Those details affect the feel of the game, durability and suitability for home, school, club or competition use.</p>

          <h2>Standard table tennis table specifications</h2>
          <p>For standard competition play, the table dimensions are set by the International Table Tennis Federation (ITTF). A regulation table measures:</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Specification</th><th>Standard measurement</th></tr></thead>
              <tbody>
                <tr><td>Length</td><td>2.74 metres</td></tr>
                <tr><td>Width</td><td>1.525 metres</td></tr>
                <tr><td>Height from floor</td><td>76 centimetres</td></tr>
                <tr><td>Net height</td><td>15.25 centimetres</td></tr>
                <tr><td>Playing surface</td><td>Dark, matte and uniform</td></tr>
              </tbody>
            </table>
          </div>
          <img className="article-img" src="/blog/table-tennis-table-dimensions.svg" alt="Standard table tennis table dimensions: 2.74 metres long, 1.525 metres wide, 76 centimetres high and a 15.25 centimetre net" width="900" height="460" loading="lazy" />
          <p>The ITTF also specifies the bounce: when a standard ball is dropped from 30 cm onto the playing surface, it should bounce approximately 23 cm. This helps ensure a consistent playing experience.</p>

          <h3>Why does tabletop thickness matter?</h3>
          <p>Thickness is one useful point of comparison when shopping for a table tennis table. Common market categories include:</p>
          <ul>
            <li><strong>12–16 mm:</strong> Often found on entry-level recreational tables for occasional home use.</li>
            <li><strong>18–22 mm:</strong> Common in better recreational and club tables, offering a balance of playability and cost.</li>
            <li><strong>25 mm:</strong> Frequently used in high-performance and competition-oriented indoor tables.</li>
          </ul>
          <p>Thickness alone does not determine quality. The core material, surface finish, manufacturing consistency, frame stability and table maintenance also matter.</p>

          <h2>Types of table tennis tables</h2>
          <h3>1. Indoor tables</h3>
          <p>Indoor tables are generally made with engineered wood or other board materials and a specialised playing finish. They are designed for controlled indoor conditions and are widely used in table tennis clubs, sports halls, schools and homes.</p>
          <h3>2. Outdoor tables</h3>
          <p>Outdoor tables use weather-resistant materials such as aluminium-composite or resin-based surfaces. They are designed to cope better with sunlight and moisture. Their playing feel can differ from indoor wooden tables.</p>
          <h3>3. Recreational tables</h3>
          <p>These are made for casual games at home, schools and community spaces. They are available across a wide range of prices and construction qualities.</p>
          <h3>4. Professional and competition tables</h3>
          <p>Competition-oriented tables are designed for reliable bounce, stability and durability. Some models carry ITTF approval for use in approved competitions. Always check the exact model rather than assuming every table from a recognised brand is approved.</p>
          <h3>5. Foldable, playback and fixed tables</h3>
          <p>Foldable tables can be moved or stored more easily. Playback tables allow one half to be raised for solo practice. Fixed tables are intended for more permanent installations where storage is not a priority.</p>

          <h2>Popular table tennis brands</h2>
          <p>Players around the world will recognise several established names in table tennis equipment. Brands often make more than tables: they may also produce blades, rubbers, balls, clothing and accessories.</p>
          <ul>
            <li><strong>Butterfly:</strong> A Japanese brand with a long-standing presence in professional table tennis equipment.</li>
            <li><strong>TIBHAR:</strong> A German table tennis brand known for competition-focused equipment, including tables, blades and rubbers.</li>
            <li><strong>STIGA:</strong> A Swedish brand with a broad range of table tennis products.</li>
            <li><strong>DONIC:</strong> A German brand used by recreational and competitive players.</li>
            <li><strong>JOOLA:</strong> An established manufacturer of table tennis equipment for different levels of play.</li>
            <li><strong>DHS:</strong> A Chinese manufacturer with a significant presence in international table tennis.</li>
            <li><strong>Double Circle:</strong> A Chinese brand offering table tennis tables and other equipment across different segments.</li>
          </ul>
          <p>There is no single universal ranking that settles which brand is best. Compare the model, tabletop thickness, construction, warranty, availability of parts and whether a particular model has the approval you need.</p>

          <h2>Our tables at Garden Town Table Tennis Club, Lahore</h2>
          <p>If you are looking for an indoor <strong>table tennis club in Lahore</strong>, GTTTC has two tables from recognised equipment brands. You can choose the table that suits your session and playing goals.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Feature</th><th>Table A</th><th>Table B</th></tr></thead>
              <tbody>
                <tr><td>Brand / model</td><td>TIBHAR</td><td>Double Circle DC-203</td></tr>
                <tr><td>Top thickness</td><td>25 mm</td><td>18 mm</td></tr>
                <tr><td>Playing category</td><td>ITTF-approved model</td><td>Club and recreational play</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Table A — TIBHAR 25 mm</h3>
          <p>TIBHAR is a well-established German table tennis brand. Our 25 mm TIBHAR table is the club&apos;s competition-oriented option, with an ITTF-approved playing surface. It is a strong choice for players who want to work on consistency, placement, spin and match play.</p>
          <h3>Table B — Double Circle DC-203, 18 mm</h3>
          <p>Our Double Circle DC-203 provides another way to enjoy table tennis at GTTTC. With an 18 mm top, it is suited to club sessions, practice and friendly games with family or friends.</p>
          <p>Whether you are a beginner, a regular player or simply arranging a match with friends, both tables are available as part of the GTTTC indoor playing experience. Please confirm the preferred table and slot when booking.</p>

          <h2>Where to play table tennis in Lahore</h2>
          <p>GTTTC is located in <strong>Garden Town, Lahore</strong>, and provides an indoor place to play throughout the day and night. The club is open 24/7, making it easier to arrange a game around work, study or family schedules. If you are searching for <strong>table tennis Lahore</strong>, indoor table tennis in Garden Town, or a place to practise with friends, you can check availability directly with our team.</p>

          <div className="cta">
            <p className="eyebrow">Your next game starts here</p>
            <h2>Book a table at Garden Town Table Tennis Club</h2>
            <p>Play on our TIBHAR or Double Circle table at our indoor table tennis club in Garden Town, Lahore. We are open 24/7.</p>
            <div className="cta-btns">
              <Link className="btn" href="/booking">Book a table online ↗</Link>
              <a className="btn btn-outline" href={SITE_CONFIG.whatsappLink + '?text=' + encodeURIComponent('Hi GTTTC, I would like to book a table tennis session. Please share availability for Table A (TIBHAR) or Table B (Double Circle).')} target="_blank" rel="noopener">Book via WhatsApp</a>
              <a className="btn btn-outline" href="https://maps.google.com/?q=39+New+Usman+Block+Garden+Town+Lahore" target="_blank" rel="noopener">Get directions</a>
            </div>
          </div>
          <p className="muted">Garden Town Table Tennis Club · 39 New, Usman Block, Garden Town, Lahore · Open 24/7 · +92 336 4208861 · info@gardentowntabletennis.com</p>
        </article>
      </section>
    </main>
  );
}
