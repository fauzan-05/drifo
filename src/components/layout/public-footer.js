import Link from "next/link";
import BrandLogo from "./brand-logo";
import "@/app/(public)/footer.css";
import "./footer-brand.css";

export default function PublicFooter() {
  return <footer className="statement-footer"><div className="statement-footer-panel"><div className="statement-footer-top"><div className="statement-footer-intro"><BrandLogo /><p>Independent voices. Unforgettable moments.<br />Bringing people together through music.<br />One stage. One shared rhythm.</p></div><nav className="statement-footer-nav" aria-label="Footer navigation"><div><h3>Home</h3><Link href="/about">Our story</Link><Link href="/artists">Artists</Link><Link href="/blog">Blog</Link><Link href="/gallery">Gallery</Link></div><div><h3>Discover</h3><a href="/#music">Our sound</a><Link href="/artists">The band</Link><Link href="/gallery">Live moments</Link><Link href="/blog">The journal</Link></div><div><h3>Connect</h3><a href="mailto:hello@drifo.com">Say hello</a><a href="mailto:hello@drifo.com?subject=Booking%20enquiry">Bookings</a><a href="mailto:hello@drifo.com?subject=Collaboration">Collaborate</a></div><div><h3>Contact Us</h3><a href="mailto:hello@drifo.com">hello@drifo.com</a><span>Music band</span><span>Since 2020</span></div></nav></div><div className="statement-footer-word" aria-hidden="true">DrifooTune</div><div className="statement-footer-bottom"><span>© {new Date().getFullYear()} DrifooTune. All rights reserved.</span><div><Link href="/about">Our story</Link><a href="mailto:hello@drifo.com">Contact us ↗</a></div></div></div></footer>;
}
