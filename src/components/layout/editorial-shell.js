import Link from "next/link";
import "./editorial.css";

export default function EditorialShell({ active, kicker, title, accent, description, children }) {
  return <main className="editorial-page"><div className="editorial-top"><section className="editorial-intro"><p className="editorial-kicker">{kicker}</p><h1>{title}<br /><span>{accent}</span><b aria-hidden="true">✸</b></h1><p>{description}</p></section></div>{children}<section className="editorial-contact"><span className="spark" aria-hidden="true">✸</span><p>GOOD MUSIC STARTS WITH A CONNECTION.</p><h2>Let’s make<br /><span>some noise.</span></h2><a href="mailto:hello@drifo.com">Get in touch ↗</a></section></main>;
}
