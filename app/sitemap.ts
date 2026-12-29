import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://gardentowntabletennis.com';
  const paths = [
    '',
    '/about',
    '/booking',
    '/facilities',
    '/coaching',
    '/memberships',
    '/rankings',
    '/policies',
    '/faq',
    '/blog',
    '/blog/how-to-start-playing-table-tennis',
    '/blog/table-tennis-tables-lahore',
    '/blog/lahore-winter-air-quality',
    '/blog/24-7-table-tennis-garden-town-lahore',
    '/contact',
  ];

  return paths.map((path) => ({
    url: base + path,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/blog/') ? 0.75 : 0.7,
  }));
}
