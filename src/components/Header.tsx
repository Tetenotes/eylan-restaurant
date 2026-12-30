"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigation, siteConfig } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Eylan home">eylan<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <a className="header-cta" href={siteConfig.reservationUrl || "/reservations"}
        target={siteConfig.reservationUrl ? "_blank" : undefined}
        rel={siteConfig.reservationUrl ? "noopener noreferrer" : undefined}>
        Reserve a table <ArrowUpRight size={15} />
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link href="/reservations" onClick={() => setOpen(false)}>Reservations</Link>
        </nav>
      )}
    </header>
  );
}
