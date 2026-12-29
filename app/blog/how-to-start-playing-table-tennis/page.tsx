import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/section';
import { SITE_CONFIG } from '@/lib/constants';

const title = 'How to Start Playing Table Tennis: A Beginner’s Guide | GTTTC Lahore';
const description = 'New to table tennis? Learn why it is a fun, healthy sport, the basic rules and scoring, seven beginner tips and a simple first practice session, plus where to learn in Garden Town, Lahore.';
const canonical = `${SITE_CONFIG.domain}/blog/how-to-start-playing-table-tennis`;
const heroImage = '/blog/how-to-start-playing-table-tennis-wide-banner.jpg';
const heroAlt = 'How to start playing table tennis – a beginner’s guide from Garden Town Table Tennis Club, Lahore.';
const heroWidth = 1672;
const heroHeight = 458;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'how to start playing table tennis',
    'table tennis for beginners',
    'table tennis rules',
    'table tennis tips',
    'table tennis coaching Lahore',
    'table tennis Lahore',
    'table tennis club Lahore',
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

export default function HowToStartPlayingTableTennis() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: `${SITE_CONFIG.domain}${heroImage}`,
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    author: { '@type': 'Organization', name: SITE_CONFIG.name },
    publisher: { '@type': 'Organization', name: SITE_CONFIG.name, logo: { '@type': 'ImageObject', url: `${SITE_CONFIG.domain}/gtttc-logo.png` } },
    mainEntityOfPage: canonical,
    about: ['Table tennis for beginners', 'Table tennis rules', 'Table tennis coaching', 'Table tennis in Lahore'],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="How to Start Playing Table Tennis" subtitle="A beginner’s guide to a fun, healthy and lifelong sport." />
      <section className="section container">
        <article className="article">
          <p className="post-meta">Beginner guide · Table tennis Lahore · 30 December 2026</p>
          <figure style={{ margin: '0 0 2rem' }}>
            <Image className="article-hero" src={heroImage} alt={heroAlt} width={heroWidth} height={heroHeight} priority unoptimized sizes="(max-width: 900px) 100vw, 900px" />
          </figure>

          <p className="lead"><strong>Want to try a new sport but don't know where to start? Table tennis is a great place to begin.</strong> Whether you're looking for a fun way to stay active, a sport to enjoy with friends, or a new skill to develop, table tennis offers something for everyone.</p>
          <p>Often called ping pong, table tennis is much more than hitting a small ball across a table. It combines movement, coordination, concentration and quick decision-making. Best of all, you don't need to be an experienced athlete to start enjoying it.</p>
          <p>At Garden Town Table Tennis Club, Lahore, beginners can get started, practise with friends and work towards becoming more confident players. Here's what you need to know before picking up your first racket.</p>
          <h2>Why Should You Start Playing Table Tennis?</h2>
          <p>Table tennis is a fun and accessible sport that can become part of a healthy and active lifestyle. It provides several physical and mental benefits.</p>
          <h3>1. A Fun Way to Stay Active</h3>
          <p>Table tennis keeps you moving throughout a game. You constantly adjust your position, move from side to side and reach for the ball. These movements help you stay physically active without the intensity of some more demanding sports.</p>
          <h3>2. Improves Hand-Eye Coordination</h3>
          <p>One of the most important skills in table tennis is coordinating what your eyes see with how your body responds. You need to track the ball, judge its direction and time your racket movement correctly.</p>
          <p>With regular practice, you can develop better coordination and control.</p>
          <h3>3. Develops Focus and Concentration</h3>
          <p>A table tennis rally requires you to pay attention to the ball, your opponent's position and the direction of each shot. You also need to make quick decisions about how to return the ball.</p>
          <p>This makes the game an enjoyable way to challenge your concentration.</p>
          <h3>4. Supports Agility and Balance</h3>
          <p>Even at a beginner level, table tennis involves quick steps, changes in direction and maintaining balance while playing shots. Practising regularly helps develop movement skills and body control.</p>
          <h3>5. A Great Social Activity</h3>
          <p>Table tennis is easy to enjoy with friends, family and colleagues. You can play casually, challenge each other to matches or work together to improve.</p>
          <p>You don't need to be competitive to enjoy the game. Sometimes, a friendly rally is all you need for a good time.</p>
          <h2>Understanding the Basic Rules of Table Tennis</h2>
          <p>Before learning different shots, it helps to understand how the game works.</p>
          <h3>1. The Objective</h3>
          <p>Table tennis is played between two players in singles or four players in doubles.</p>
          <p>The objective is simple: hit the ball over the net so that it bounces on your opponent's side of the table. Your opponent must return it before it bounces twice on their side.</p>
          <p>A point is won when your opponent fails to make a legal return.</p>
          <h3>2. How Scoring Works</h3>
          <ul><li>A standard game is played to 11 points.</li><li>You must win by at least two points.</li><li>If the score reaches 10–10, play continues until one player leads by two points.</li><li>A match can consist of several games, depending on the competition format.</li></ul>
          <h3>3. Serving Rules</h3>
          <p>Every point begins with a serve.</p>
          <p>To serve correctly:</p>
          <ul><li>Place the ball on your open, flat palm.</li><li>Toss the ball upwards at least 16 cm.</li><li>Strike the ball as it falls.</li><li>The ball must bounce once on your side and then once on your opponent's side.</li><li>Keep the ball visible to your opponent and serve from behind your end line.</li></ul>
          <p>Each player serves for two consecutive points before the serve changes. At 10–10, players alternate serving after every point.</p>
          <h3>4. Returning the Ball</h3>
          <p>After a legal serve, players take turns hitting the ball.</p>
          <p>The ball must bounce on your opponent's side before they return it. You cannot hit the ball before it bounces on your side.</p>
          <p>During a rally, the ball can touch the net and still be a valid shot if it lands correctly on the opponent's side.</p>
          <h3>5. Doubles Rules</h3>
          <p>Doubles follows the same basic scoring system, but players must serve diagonally, from the right-hand half of their side to the right-hand half of the opponent's side.</p>
          <p>Partners also take turns hitting the ball in the correct sequence.</p>
          <h2>7 Beginner Tips to Help You Improve</h2>
          <p>You don't need powerful shots or complicated techniques when starting out. Focus on developing good habits first.</p>
          <h3>1. Learn the Correct Racket Grip</h3>
          <p>The most common grip is called the shakehand grip. Hold the racket as if you are shaking someone's hand.</p>
          <p>Keep your grip relaxed rather than squeezing the handle too tightly. A relaxed grip makes it easier to control the racket and adjust its angle.</p>
          <h3>2. Pay Attention to Your Racket Angle</h3>
          <p>The angle of your racket has a major effect on where the ball travels.</p>
          <ul><li><strong>Racket too open:</strong> The ball may travel too high or fly off the end of the table.</li><li><strong>Racket too closed:</strong> The ball may hit the net.</li><li><strong>A controlled angle:</strong> Helps you direct the ball towards your opponent's side.</li></ul>
          <p>As a beginner, start with a slightly closed racket angle for a basic forward drive. Make small adjustments depending on the incoming ball rather than changing the angle dramatically.</p>
          <p>Remember that the correct angle also depends on the ball's speed and spin.</p>
          <h3>3. Keep Your Knees Slightly Bent</h3>
          <p>Avoid standing completely upright while playing.</p>
          <p>Keep your knees slightly bent, feet approximately shoulder-width apart and body weight balanced towards the front of your feet.</p>
          <p>This ready position makes it easier to move in either direction and respond to your opponent's shots.</p>
          <h3>4. Watch the Ball Carefully</h3>
          <p>It sounds obvious, but beginners often look at their opponent or the racket instead of following the ball.</p>
          <p>Try to watch the ball throughout the rally. Pay attention to its bounce, speed and direction so you can prepare your next shot.</p>
          <h3>5. Focus on Control Before Power</h3>
          <p>One common beginner mistake is trying to hit every ball as hard as possible.</p>
          <p>Instead, start with gentle, controlled shots. Your first goal should be to keep the ball on the table and maintain a rally.</p>
          <p>Once you develop consistency, you can gradually work on adding speed and spin.</p>
          <h3>6. Learn the Forehand and Backhand</h3>
          <p>The forehand and backhand are two of the most important basic strokes.</p>
          <ul><li><strong>Forehand:</strong> Usually played on your dominant-hand side, using a forward movement of the racket.</li><li><strong>Backhand:</strong> Played across the front of your body, using a controlled movement to return the ball.</li></ul>
          <p>Practise both strokes instead of relying entirely on one. Developing both will help you cover more of the table.</p>
          <h3>7. Practise Footwork</h3>
          <p>Good table tennis is not just about your hands. Your feet play an important role too.</p>
          <p>Practise moving sideways with small, balanced steps. Try to return to a comfortable ready position after each shot.</p>
          <p>Good footwork helps you reach the ball without stretching awkwardly or losing your balance.</p>
          <h2>What Should Your First Table Tennis Practice Session Look Like?</h2>
          <p>If you're completely new to the sport, don't worry about playing a competitive match immediately.</p>
          <p>A simple first session could look like this:</p>
          <ol><li><strong>5 minutes:</strong> Get comfortable holding the racket and bouncing the ball.</li><li><strong>10 minutes:</strong> Practise gentle forehand shots with a partner.</li><li><strong>10 minutes:</strong> Practise basic backhand shots.</li><li><strong>10 minutes:</strong> Try keeping a rally going without worrying about winning points.</li><li><strong>5 minutes:</strong> Play a friendly game and enjoy the experience.</li></ol>
          <p>The most important thing is to build confidence and become comfortable with the ball.</p>
          <p>As you improve, you can introduce serving, spin, placement and more advanced techniques.</p>
          <h2>Learn Table Tennis with Professional Guidance in Lahore</h2>
          <p>Watching tutorials and practising with friends can help you get started, but learning the correct technique from the beginning can make a big difference.</p>
          <p>A coach can help you:</p>
          <ul><li>Develop the correct grip and playing stance.</li><li>Understand racket angles and ball control.</li><li>Improve your forehand and backhand techniques.</li><li>Learn serving, returning and basic spin.</li><li>Identify and correct mistakes before they become habits.</li><li>Follow a structured practice routine based on your skill level.</li></ul>
          <p>At <strong>Garden Town Table Tennis Club</strong>, located in Garden Town, Lahore, you can enjoy indoor table tennis in a dedicated playing environment.</p>
          <p>Whether you're a complete beginner or someone looking to improve an existing game, ask us about coaching availability and how to get started with professional guidance.</p>
          <p>You can also bring a friend, practise together and enjoy a friendly game at your own pace.</p>

          <div className="cta">
            <p className="eyebrow">Ready to start playing?</p>
            <h2>Take your first step at Garden Town Table Tennis Club</h2>
            <p>You don’t need previous experience to enjoy table tennis. All you need is a willingness to learn, a little practice and the right guidance. We are open 24/7 in Garden Town, Lahore.</p>
            <div className="cta-btns">
              <Link className="btn" href="/booking">Book a table online ↗</Link>
              <Link className="btn btn-outline" href="/coaching">Explore coaching</Link>
              <a className="btn btn-outline" href={SITE_CONFIG.whatsappLink + '?text=' + encodeURIComponent('Hi GTTTC, I am a beginner and would like to start playing table tennis. Please share availability and coaching details.')} target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </div>
          <p className="muted">Garden Town Table Tennis Club · 39 New, Usman Block, Garden Town, Lahore · Open 24/7 · +92 336 4208861 · info@gardentowntabletennis.com</p>
          <p className="muted"><em>Garden Town Table Tennis Club – Your place to play, practise and improve in Lahore.</em></p>
        </article>
      </section>
    </main>
  );
}
