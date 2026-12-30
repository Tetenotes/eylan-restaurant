import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">A table at Eylan</p>
          <h2>Make room<br /><em>for a moment.</em></h2>
        </div>
        <Link className="round-link" href="/reservations" aria-label="Make a reservation"><ArrowUpRight size={26} /></Link>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark footer-mark" href="/">eylan<span>.</span></Link>
        <div className="footer-links">
          <Link href="/menu">Menu</Link>
          <Link href="/about">Our story</Link>
          <Link href="/visit">Visit</Link>
          <Link href="/private-dining">Private dining</Link>
        </div>
        <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
