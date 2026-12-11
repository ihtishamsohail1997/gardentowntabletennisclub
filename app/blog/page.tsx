import Link from 'next/link';
import { PageHero, Section } from '@/components/section';

export const metadata = {
  title: 'Table Tennis Blog',
  description: 'News, tips, wellbeing and updates from Garden Town Table Tennis Club in Lahore.',
};

const posts = [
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
  return <main><PageHero title="Club Blog" subtitle="Stories, tips and updates for Lahore’s table tennis community." />
    <Section title="Latest articles"><div className="grid gap-6 md:grid-cols-2">{posts.map(post =>
      <Link key={post.href} href={post.href} className="card block">
        <img src={post.image} alt={post.alt} width={post.width} height={post.height} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '1rem', marginBottom: '1rem' }} />
        <p className="eyebrow">{post.eyebrow}</p><h3 className="text-2xl font-bold">{post.title}</h3>
        <p className="muted">{post.description}</p><span className="text-cyan">Read article →</span>
      </Link>)}</div></Section>
  </main>;
}
