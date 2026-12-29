import Link from 'next/link';
import { PageHero, Section } from '@/components/section';

export const metadata = {
  title: 'Table Tennis Blog | Garden Town Lahore',
  description: 'Table tennis guides, playing tips, equipment explainers and club updates for Lahore. Explore indoor table tennis at Garden Town Table Tennis Club.',
};

const posts = [
  {
    href: '/blog/how-to-start-playing-table-tennis',
    image: '/blog/how-to-start-playing-table-tennis-wide-banner.jpg',
    alt: 'How to start playing table tennis – a beginner’s guide from Garden Town Table Tennis Club, Lahore.',
    width: 1672,
    height: 458,
    eyebrow: 'Beginner guide · Table tennis Lahore',
    title: 'How to Start Playing Table Tennis: A Beginner’s Guide',
    description: 'Why table tennis is a fun, healthy sport, the basic rules and scoring, seven tips to improve and a simple first practice session.',
  },
  {
    href: '/blog/table-tennis-tables-lahore',
    image: '/blog/table-tennis-tables-lahore-banner.jpg',
    alt: 'Table tennis tables explained – specifications, types and brands at Garden Town Table Tennis Club, Lahore.',
    width: 1672,
    height: 941,
    eyebrow: 'Equipment guide · Table tennis Lahore',
    title: 'Table Tennis Tables Explained: Specs, Types & Brands',
    description: 'Understand standard table dimensions, tabletop thickness, indoor and outdoor table types, leading brands, and our TIBHAR and Double Circle tables in Garden Town, Lahore.',
  },
  {
    href: '/blog/lahore-winter-air-quality',
    image: '/blog/gtttc-winter-indoors.jpg',
    alt: 'Enjoy table tennis indoors at Garden Town Table Tennis Club, Lahore — stay active this winter despite outdoor smog.',
    width: 1536,
    height: 1024,
    eyebrow: 'Wellbeing · Lahore',
    title: 'Lahore’s Winter Smog: Keep Moving, Play Smart and Find Your Indoor Game',
    description: 'Air quality can be uncertain in winter. Explore sensible outdoor precautions and an indoor way to keep active with friends and family.',
  },
  {
    href: '/blog/24-7-table-tennis-garden-town-lahore',
    image: '/blog/24-7-table-tennis-lahore-hero.jpg',
    alt: '24/7 table tennis in Garden Town, Lahore',
    width: 1200,
    height: 630,
    eyebrow: 'Club guide · Lahore',
    title: 'Looking for 24/7 Table Tennis in Lahore? Visit Garden Town Table Tennis Club',
    description: 'Everything about our tables, rates, off-peak discount, beginner tips and how to book.',
  },
];

export default function Blog() {
  return <main><PageHero title="Club Blog" subtitle="Stories, equipment guides and playing tips for Lahore’s table tennis community." />
    <Section title="Latest articles"><div className="grid gap-6 md:grid-cols-2">{posts.map(post =>
      <Link key={post.href} href={post.href} className="card block">
        <img src={post.image} alt={post.alt} width={post.width} height={post.height} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem', marginBottom: '1rem' }} />
        <p className="eyebrow">{post.eyebrow}</p><h3 className="text-2xl font-bold">{post.title}</h3>
        <p className="muted">{post.description}</p><span className="text-cyan">Read article →</span>
      </Link>)}</div></Section>
  </main>;
}
