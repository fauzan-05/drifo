import Link from "next/link";
import "./home.css";
import "./footer.css";

export const metadata = { title: "DrifooTune | Music that moves you", description: "Independent spirits. One shared sound. Discover the music and the world of DrifooTune." };

const photos = [
  ["photo-1506157786151-b8491531f063", "A crowd sharing a live music moment"],
  ["photo-1516280440614-37939bbacd81", "Microphone under stage lighting"],
  ["photo-1510915361894-db8b60106cb1", "Acoustic guitar detail"],
  ["photo-1470229722913-7c0e2dbbafd3", "Lights above a live music crowd"],
  ["photo-1519892300165-cb5542fb47c7", "Drums ready for a live session"],
  ["photo-1598488035139-bdbb2231ce04", "Inside a recording studio"],
];

export default function HomePage() {
  return <main className="rock-home">
    <section className="rock-hero">
      <img className="rock-hero-photo" src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2400&q=90" alt="" />
      
      <div className="rock-hero-copy"><p className="rock-eyebrow">DRIFOOTUNE / MUSIC BAND / SINCE 2020</p><h1>Feel the sound.<br />Live the moment.</h1><p>Raw energy. Real voices. One shared rhythm. We’re DrifooTune bringing people together through music that stays with you long after the lights go down.</p><div className="rock-buttons"><Link className="rock-button" href="/artists">Meet the band</Link><a className="rock-button rock-outline" href="#music">Explore our sound</a></div></div>
      <div className="rock-hero-foot"><span>INDEPENDENT SPIRITS. ONE FREQUENCY.</span><a href="#music">SCROLL TO EXPLORE ↓</a></div>
    </section>
    <section className="rock-music rock-section" id="music"><div className="rock-record-art" aria-label="Decorative vinyl record and studio photograph" role="img"><div className="rock-vinyl"><i /></div><div className="rock-record-cover"><img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=85" alt="" loading="lazy" /><span>DRIFOOTUNE<small>THE SOUND OF US</small></span></div></div><div className="rock-section-copy"><span className="rock-watermark" aria-hidden="true">MUSIC</span><p className="rock-eyebrow">OUR WORLD, IN SOUND</p><h2>A little louder.<br />A little closer.</h2><p>Late-night sessions. The rush of a live room. The emotions behind every note. Our sound brings individual voices together into something that belongs to all of us.</p><p>Step behind the music and meet the people who bring it to life.</p><Link className="rock-button" href="/artists">Discover the artists ↗</Link></div></section>
    <section className="rock-story rock-section"><div className="rock-section-copy"><span className="rock-watermark" aria-hidden="true">THE BAND</span><p className="rock-eyebrow">MORE THAN THE MUSIC</p><h2>Different voices.<br />One heartbeat.</h2><p>A melody, a moment, a room full of people feeling the same thing. That connection is why we do what we do.</p><Link className="rock-text-link" href="/about">Get to know DrifooTune ↗</Link></div><div className="rock-story-image"><img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85" alt="A live music crowd beneath an open sky" loading="lazy" /><span>GOOD MUSIC. REAL CONNECTION.</span></div></section>
    <section className="rock-gallery rock-section"><div className="rock-gallery-heading"><span className="rock-watermark" aria-hidden="true">ON & OFF STAGE</span><p className="rock-eyebrow">A VISUAL DIARY</p><h2>Inside our world.</h2><p>Studio sessions, stage lights, and everything in between.</p><Link className="rock-text-link" href="/gallery">Explore the gallery ↗</Link></div><div className="rock-photo-grid">{photos.map(([id, alt]) => <Link href="/gallery" key={id} aria-label={`Open gallery: ${alt}`}><img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=750&q=85`} alt={alt} loading="lazy" /></Link>)}</div><p className="rock-photo-note">Reference photography — original band moments coming soon.</p></section>
    <section className="rock-booking"><p className="rock-eyebrow">LET’S MAKE SOMETHING MEMORABLE</p><h2>Your stage.<br />Our energy.</h2><a className="rock-button" href="mailto:hello@drifo.com">Get in touch ↗</a></section>
    
  </main>;
}
