import { SITE_CONFIG } from '@/lib/constants';

const slug = '24-7-table-tennis-garden-town-lahore';
const title = 'Looking for 24/7 Table Tennis in Lahore? Visit Garden Town Table Tennis Club';
const description = 'Everything about 24/7 table tennis in Garden Town, Lahore: our tables, rates, off-peak discount, beginner tips and how to book.';
const url = `${SITE_CONFIG.domain}/blog/${slug}`;
const image = `${SITE_CONFIG.domain}/blog/24-7-table-tennis-lahore-hero.jpg`;

function xml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export async function GET() {
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${xml(SITE_CONFIG.name)} Blog</title>
    <link>${xml(SITE_CONFIG.domain)}/blog</link>
    <description>News, tips and updates from Garden Town Table Tennis Club in Lahore.</description>
    <language>en-PK</language>
    <lastBuildDate>Thu, 10 Dec 2026 00:00:00 GMT</lastBuildDate>
    <item>
      <title>${xml(title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <description>${xml(description)}</description>
      <pubDate>Thu, 10 Dec 2026 00:00:00 GMT</pubDate>
      <enclosure url="${xml(image)}" type="image/jpeg"/>
      <content:encoded><![CDATA[<p>${description}</p><p><img src="${image}" alt="Garden Town Table Tennis Club Lahore"/></p><p><a href="${url}">Read the full article</a></p>]]></content:encoded>
    </item>
  </channel>
</rss>`;
  return new Response(feed, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
