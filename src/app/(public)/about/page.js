import Link from "next/link";
import "@/components/layout/editorial.css";
import "./about.css";

export const metadata = {
  title: "About",
  description: "Meet Drifo. Independent spirits, a shared rhythm, and music that moves us together.",
};

const principles = [
  { number: "01", title: "Feeling comes first.", copy: "A melody, a moment, a room full of strangers singing together. We make music for that feeling." },
  { number: "02", title: "Made together.", copy: "Different influences. Different voices. One shared sound. Collaboration is at the heart of everything we create." },
  { number: "03", title: "Always in motion.", copy: "Every rehearsal is a chance to explore. Every stage is a new conversation. We keep listening, learning, and creating." },
];

function Logo() {
  return <span className="about-logo">drifo<span>®</span></span>;
}

export default function AboutPage() {
  return (
    <main className="band-about">
      <section className="about-hero">
        
        <div className="about-hero-top"><span className="about-kicker">INDEPENDENT SPIRITS. SHARED FREQUENCY.</span><span className="about-edition">THE PEOPLE BEHIND THE SOUND ↘</span></div>
        <h1>Different voices.<br /><span>One rhythm.</span><span className="about-heading-star" aria-hidden="true">✸</span></h1>
        <div className="about-hero-bottom"><p>We are Drifo. A collective of musicians<br />turning raw feeling into a shared experience.</p><a href="#our-story">Get to know us <span>↓</span></a></div>
        <div className="about-soundscape" role="img" aria-label="Abstract orange sound waves moving across a dark stage"><span className="soundscape-label">DRIFO — TURN IT UP.</span><div className="soundscape-lines" /><span className="soundscape-caption">GOOD MUSIC. REAL CONNECTION.</span></div>
      </section>
      <section className="band-story" id="our-story"><div className="story-label"><span className="spark" aria-hidden="true">✸</span><p>01 / OUR STORY</p></div><div><p className="eyebrow">A little about us</p><h2>It starts with a spark.<br />It becomes <span className="speed-pill inline-pill" /> a sound.<br /><span className="muted">It stays with you.</span></h2><div className="story-paragraphs"><p>For us, music is a place to meet. A way to say the things that ordinary words can’t quite reach. Drifo brings individual voices together with one simple intention: to make you feel something.</p><p>From the quiet moments of writing to the energy of a live room, we follow the sound wherever it takes us. No two performances are the same. The connection is what stays.</p></div></div></section>
      <section className="band-principles"><div className="principles-heading"><p className="about-kicker">WHAT KEEPS US IN SYNC</p><h2>More than music.<br /><span className="muted">A way of being.</span></h2></div><div className="principles-grid">{principles.map((principle) => <article key={principle.number}><span className="principle-number">/{principle.number}</span><span className="spark" aria-hidden="true">✸</span><h3>{principle.title}</h3><p>{principle.copy}</p></article>)}</div></section>
      <section className="about-invitation"><span className="spark" aria-hidden="true">✸</span><p>THE NEXT CHAPTER SOUNDS BETTER WITH YOU.</p><h2>Let’s make<br /><span>some noise.</span></h2><a href="mailto:hello@drifo.com">Get in touch <span>↗</span></a></section>
      
    </main>
  );
}
