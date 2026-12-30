import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Private dining",
  description: "Ask the Eylan team about private dining and group experiences."
};

export default function PrivateDiningPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Gather a little closer</p>
        <h1>Make it<br /><em>your occasion.</em></h1>
        <p className="page-intro">For celebrations, thoughtful get-togethers and special occasions, connect with our team to discuss possibilities.</p>
      </section>
      <section className="private-layout section-pad">
        <div className="private-photo"><Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1500&q=85" alt="Restaurant interior prepared for dining" fill sizes="(max-width: 760px) 100vw, 55vw" /></div>
        <div>
          <p className="eyebrow">Plan something memorable</p>
          <h2 className="display-heading">A place for<br /><em>your people.</em></h2>
          <p className="body-copy">Tell us a little about your occasion, preferred date and group size. Our team can share the current private dining options and availability.</p>
          <Link className="button button-dark" href="/visit">Enquire with our team <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
