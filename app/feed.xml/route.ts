import { SITE_CONFIG } from '@/lib/constants';

const articles = [
  { slug: 'how-to-start-playing-table-tennis', title: 'How to Start Playing Table Tennis: A Beginner’s Guide', description: 'Why table tennis is a fun, healthy sport, the basic rules and scoring, seven tips to improve and a simple first practice session.', date: 'Wed, 30 Dec 2026 00:00:00 GMT', image: '/blog/how-to-start-playing-table-tennis-wide-banner.jpg' },
  { slug: 'lahore-winter-air-quality', title: 'Lahore’s Winter Smog: Keep Moving, Play Smart and Find Your Indoor Game', description: 'Winter air pollution can make outdoor exercise uncomfortable or risky for some people. Learn practical precautions and discover indoor table tennis at GTTTC.', date: 'Fri, 11 Dec 2026 00:00:00 GMT', image: '/blog/gtttc-winter-indoors.jpg' },
  { slug: '24-7-table-tennis-garden-town-lahore', title: 'Looking for 24/7 Table Tennis in Lahore? Visit Garden Town Table Tennis Club', description: 'Everything about 24/7 table tennis in Garden Town, Lahore: our tables, rates, off-peak discount, beginner tips and how to book.', date: 'Thu, 10 Dec 2026 00:00:00 GMT', image: '/blog/24-7-table-tennis-lahore-hero.jpg' },
];
function xml(value: string) { return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;'); }
export async function GET() {
  const items = articles.map(article => {
    const url = `${SITE_CONFIG.domain}/blog/${article.slug}`;
    return `<item><title>${xml(article.title)}</title><link>${xml(url)}</link><guid isPermaLink="true">${xml(url)}</guid><description>${xml(article.description)}</description><pubDate>${article.date}</pubDate><enclosure url="${xml(SITE_CONFIG.domain + article.image)}" type="image/jpeg"/><content:encoded><![CDATA[<p>${article.description}</p><p><a href="${url}">Read the full article</a></p>]]></content:encoded></item>`;
  }).join('\n');
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>${xml(SITE_CONFIG.name)} Blog</title><link>${xml(SITE_CONFIG.domain)}/blog</link><description>News, tips and updates from Garden Town Table Tennis Club in Lahore.</description><language>en-PK</language><lastBuildDate>Fri, 11 Dec 2026 00:00:00 GMT</lastBuildDate>${items}</channel></rss>`;
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } });
}