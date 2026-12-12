"use client";

import Link from "next/link";
import BrandLogo from "./brand-logo";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import "./navbar-logo.css";

const links = [["/", "Home"], ["/about", "About"], ["/artists", "Artists"], ["/blog", "Blog"], ["/gallery", "Gallery"]];

export default function PublicHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const toggleRef = useRef(null);
  const menuOpen = openPath === pathname;
  function closeMenu() {
    setOpenPath(null);
  }
  return <header className="shared-header" data-menu-open={menuOpen} onKeyDown={(event) => { if (event.key === "Escape" && menuOpen) { closeMenu(); toggleRef.current?.focus(); } }}><BrandLogo onClick={closeMenu} /><button ref={toggleRef} type="button" className="nav-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="public-navigation" onClick={() => setOpenPath(menuOpen ? null : pathname)}><span /><span /><span /></button><nav id="public-navigation" aria-label="Main navigation">{links.map(([href, label]) => {
    const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
    return <Link key={href} href={href} onClick={closeMenu} aria-current={active ? "page" : undefined}>{label}</Link>;
  })}</nav><a className="shared-header-contact" href="mailto:hello@drifo.com">Contact us ↗</a></header>;
}
