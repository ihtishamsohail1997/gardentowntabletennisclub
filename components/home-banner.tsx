import Image from 'next/image';
import Link from 'next/link';

/**
 * Homepage hero banner shown directly below the site header.
 * Image: /public/gtttc-home-banner-v2.jpg (1600x900, 16:9).
 * The whole banner links to /booking because the artwork contains a
 * "Book Your Table" button. Replace the JPEG (use a NEW filename so caches refresh, and
 * update src/width/height below if the size changes) to change the banner.
 * `unoptimized` serves the already-compressed JPEG as is, so it does not
 * depend on the Next.js image optimizer running on the host.
 */
export function HomeBanner() {
  return (
    <section className="home-banner" aria-label="Garden Town Table Tennis Club">
      <Link href="/booking" className="home-banner-link" aria-label="Book your table at Garden Town Table Tennis Club">
        <Image
          src="/gtttc-home-banner-v2.jpg"
          alt="Play table tennis in a friendly club: two players at a blue table in the Garden Town Table Tennis Club hall. Train, play, connect. Book your table."
          width={1600}
          height={900}
          priority
          unoptimized
          sizes="100vw"
          className="home-banner-img"
        />
      </Link>
    </section>
  );
}
