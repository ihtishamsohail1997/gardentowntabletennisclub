'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

const articles: { href: string; image: string; alt: string; fit?: 'contain'; eyebrow: string; title: string; description: string; label: string }[] = [
  { href: '/blog/how-to-start-playing-table-tennis', image: '/blog/how-to-start-playing-table-tennis-wide-banner.jpg', alt: 'How to start playing table tennis – a beginner’s guide from Garden Town Table Tennis Club, Lahore.', fit: 'contain', eyebrow: 'Beginner guide · Lahore', title: 'How to Start Playing Table Tennis: A Beginner’s Guide', description: 'Why table tennis is a fun, healthy sport, the basic rules and scoring, seven tips to improve and a simple first practice session.', label: 'Read the beginner guide' },
  { href: '/blog/table-tennis-tables-lahore', image: '/blog/table-tennis-tables-lahore-banner.jpg', alt: 'Table tennis tables explained – specifications, types and brands at Garden Town Table Tennis Club, Lahore.', fit: 'contain', eyebrow: 'Equipment guide · Lahore', title: 'Table Tennis Tables Explained: Specs, Types & Brands in Lahore', description: 'Learn standard table dimensions, playing-surface thickness, indoor and outdoor table types and leading brands, plus the TIBHAR and Double Circle tables at GTTTC.', label: 'Read the equipment guide' },
  { href: '/blog/lahore-winter-air-quality', image: '/blog/gtttc-winter-indoors.jpg', alt: 'Indoor table tennis at Garden Town Table Tennis Club during Lahore winter.', eyebrow: 'Wellbeing · Lahore', title: 'Lahore’s Winter Smog: Keep Moving, Play Smart and Find Your Indoor Game', description: 'Air quality can be uncertain in winter. Read sensible outdoor precautions and discover an indoor way to stay active with friends and family.', label: 'Read the winter guide' },
  { href: '/blog/24-7-table-tennis-garden-town-lahore', image: '/blog/24-7-table-tennis-lahore-hero.jpg', alt: 'Indoor table tennis at Garden Town Table Tennis Club, Lahore.', eyebrow: 'Club guide · Open 24/7', title: 'Looking for 24/7 Table Tennis in Lahore?', description: 'Explore our tables, rates, off-peak discount, beginner tips and how to book your next game.', label: 'Explore the club guide' },
];

export function BlogSlideshow() {
  const [active, setActive] = useState(0);
  const go = useCallback((direction: number) => setActive(current => (current + direction + articles.length) % articles.length), []);
  useEffect(() => {
    const timer = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(timer);
  }, [go]);
  const article = articles[active];
  return <section className="section container" aria-label="Featured club blog articles">
    <div className="flex items-end justify-between gap-4 flex-wrap mb-5">
      <div><p className="eyebrow">From the club</p><h2 className="mb-0">Latest from our blog</h2><p className="muted mt-2">Tips, updates and stories for Lahore’s table tennis community.</p></div>
      <Link className="btn btn-outline" href="/blog">All articles →</Link>
    </div>
    <div className="card" style={{padding:0,overflow:'hidden'}}>
      <div className="grid grid-2" style={{gap:0,alignItems:'stretch'}}>
        <Link href={article.href} aria-label={article.title} style={{display:'block',minHeight:240}}>
          <img src={article.image} alt={article.alt} width="1200" height="630" loading="lazy" style={{width:'100%',height:'100%',minHeight:240,maxHeight:420,objectFit:article.fit||'cover',background:'#040c26',display:'block'}} />
        </Link>
        <div style={{padding:'clamp(1.25rem,4vw,2.5rem)',display:'flex',flexDirection:'column',justifyContent:'center'}}>
          <p className="eyebrow">{article.eyebrow} · Article {active+1} of {articles.length}</p>
          <h3 className="text-2xl font-bold" style={{lineHeight:1.2}}>{article.title}</h3>
          <p className="muted" style={{lineHeight:1.75}}>{article.description}</p>
          <div className="flex gap-3 flex-wrap items-center mt-4">
            <Link className="btn" href={article.href}>{article.label} →</Link>
            <div className="flex gap-2" aria-label="Slideshow controls">
              <button type="button" className="btn btn-outline" onClick={()=>go(-1)} aria-label="Previous blog article">←</button>
              <button type="button" className="btn btn-outline" onClick={()=>go(1)} aria-label="Next blog article">→</button>
            </div>
          </div>
          <div className="flex gap-2 mt-5" role="group" aria-label="Choose featured article">
            {articles.map((item,index)=><button key={item.href} type="button" onClick={()=>setActive(index)} aria-label={'Show article '+(index+1)} aria-pressed={active===index} style={{width:active===index?30:10,height:10,borderRadius:999,border:0,cursor:'pointer',background:active===index?'var(--blue)':'#526582',transition:'width .2s'}} />)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
