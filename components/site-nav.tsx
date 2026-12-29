'use client';

import Link from 'next/link';
import { useState } from 'react';

export function SiteNav({ links }: { links: [string, string][] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="menu-ribbon">
      <div className="container menu-ribbon-inner">
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-menu" className={open ? 'navlinks is-open' : 'navlinks'} aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
        </nav>
        <Link className="btn nav-cta" href="/booking">
          Book Now <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
