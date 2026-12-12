import Link from 'next/link';
import { PageHero, Section } from '@/components/section';

export const metadata = {
  title: 'About Us',
  description: 'Discover the people, passion and community behind Garden Town Table Tennis Club in Lahore, and meet its founder, Aadil.',
};

export default function AboutPage() {
  return <main>
    <PageHero title="More Than a Game" subtitle="A welcoming indoor home for table tennis in Lahore—built around a shared love of the game, community and getting better together." />

    <Section title="Who We Are" eyebrow="Garden Town Table Tennis Club">
      <div className="grid grid-2 items-center">
        <div>
          <p className="lead">Garden Town Table Tennis Club is an indoor table tennis space created for everyone who enjoys the sport—from curious first-timers to experienced and competitive players.</p>
          <p className="muted">We believe table tennis should be easy to discover, fun to play and something people can keep coming back to. Whether you arrive to practise, enjoy a friendly match, meet fellow players or challenge yourself, our aim is for you to feel comfortable and part of the community.</p>
          <p className="muted">With quality tables, a dedicated indoor setting and a friendly atmosphere, we want to make it easier for Lahore's table tennis community to come together and enjoy the game.</p>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=85" alt="Placeholder image representing an indoor sports and club environment" style={{width:'100%',height:'auto',borderRadius:'1rem'}} />
          <p className="muted text-sm mt-3">Club photography placeholder — to be replaced with a genuine GTTTC photo.</p>
        </div>
      </div>
    </Section>

    <Section title="A Place for Every Player" eyebrow="Our philosophy">
      <div className="grid grid-3">
        <div className="card"><h3 className="text-xl font-bold">New to the game?</h3><p className="muted">Come try table tennis, learn at your own pace and enjoy your first rallies in a welcoming environment.</p></div>
        <div className="card"><h3 className="text-xl font-bold">Play for the love of it</h3><p className="muted">Bring friends, share a match and make time for a sport that is social, active and full of energy.</p></div>
        <div className="card"><h3 className="text-xl font-bold">Ready to compete?</h3><p className="muted">Use your time at the club to practise, sharpen your game and connect with other committed players.</p></div>
      </div>
    </Section>

    <Section title="The Story Behind the Club" eyebrow="A founder's passion">
      <div className="grid grid-2 items-center">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" alt="Generic portrait placeholder for CEO Aadil" style={{width:'100%',height:'auto',borderRadius:'1rem'}} />
          <p className="muted text-sm mt-3">Portrait placeholder for Aadil. Replace with his approved photograph.</p>
        </div>
        <div>
          <p className="eyebrow">Meet our CEO</p>
          <h2 className="text-3xl font-black">Aadil</h2>
          <p className="muted">Business graduate · HR &amp; Recruitment professional · Table tennis enthusiast</p>
          <p className="muted">Aadil's professional career has been in human resources and recruitment, where he has spent around five years working with people and building his career. Away from work, sport—especially table tennis—has always been a passion.</p>
          <p className="muted">After playing himself, welcoming friends over for games and organizing table tennis tournaments, he began imagining a dedicated indoor place in Lahore where people could enjoy the sport on quality tables, whatever their level.</p>
          <p className="muted">That idea became Garden Town Table Tennis Club: a friendly space open to beginners, hobby players and experienced competitors alike. For Aadil, the club is a passion project—a way to share the game he loves and help more people find their own place in it.</p>
        </div>
      </div>
    </Section>

    <Section title="Come Play With Us" eyebrow="Your club, your community">
      <div className="cta">
        <h2>There’s a place for you at the table.</h2>
        <p className="muted">Bring a friend, start learning or simply enjoy a match. We’d love to welcome you to Garden Town Table Tennis Club.</p>
        <div className="cta-btns"><Link className="btn" href="/booking">Book a Table →</Link><Link className="btn btn-outline" href="/contact">Get in Touch</Link></div>
      </div>
    </Section>
  </main>;
}
