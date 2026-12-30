import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

const images = {
  hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=88",
  plate: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  room: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
  detail: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85"
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={images.hero} alt="An atmospheric fine dining table setting" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">A contemporary dining experience</p>
          <h1>Gather.<br /><em>Savour.</em><br />Stay awhile.</h1>
          <div className="hero-bottom">
            <p>Thoughtful cooking. Warm hospitality.<br />A place to come together.</p>
            <Link href="/menu" className="text-link light-link">Explore the menu <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <a className="scroll-cue" href="#intro"><ArrowDown size={16} /> Scroll to discover</a>
      </section>

      <section className="intro section-pad" id="intro">
        <Reveal>
          <p className="eyebrow">Welcome to Eylan</p>
          <h2 className="display-heading">A sense of place.<br /><em>A taste of somewhere new.</em></h2>
        </Reveal>
        <div className="intro-bottom">
          <div className="intro-spacer" />
          <Reveal delay={0.12}>
            <p className="body-large">Eylan is a place to slow down, share a meal, and enjoy the details. Discover a considered approach to dining shaped by season, craft, and the pleasure of gathering.</p>
            <Link href="/about" className="text-link">Discover our story <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-image image-tall">
          <Image src={images.plate} alt="A carefully composed seasonal dish" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className="feature-copy">
          <Reveal>
            <p className="eyebrow">At the table</p>
            <h2 className="display-heading">Made with<br /><em>intention.</em></h2>
            <p className="body-copy">A menu is always a conversation between ingredients, imagination, and the people around the table. Explore the dishes and drinks currently being served at Eylan.</p>
            <Link href="/menu" className="text-link">View the menu <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="image-story">
        <Image src={images.room} alt="Warm, welcoming restaurant interior" fill sizes="100vw" />
        <div className="image-story-overlay" />
        <Reveal className="image-story-content">
          <p className="eyebrow light">The Eylan experience</p>
          <h2>Come as you are.<br /><em>Leave with a story.</em></h2>
          <Link href="/visit" className="text-link light-link">Plan your visit <ArrowUpRight size={16} /></Link>
        </Reveal>
      </section>

      <section className="closing section-pad">
        <Reveal>
          <p className="eyebrow">Your seat is waiting</p>
          <h2 className="display-heading">Good food.<br /><em>Good company.</em></h2>
          <Link className="button button-dark" href="/reservations">Make a reservation <ArrowUpRight size={16} /></Link>
        </Reveal>
        <div className="closing-detail">
          <Image src={images.detail} alt="Restaurant dining detail" width={560} height={420} sizes="(max-width: 760px) 80vw, 35vw" />
        </div>
      </section>
    </>
  );
}
