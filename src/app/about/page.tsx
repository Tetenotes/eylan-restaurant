import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  MoveUpRight
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import "./about.css";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover Eylan, our approach to exceptional dining, thoughtful hospitality and memorable experiences."
};

const principles = [
  {
    number: "01",
    title: "A considered approach",
    description:
      "Every element of the experience is approached with intention. From the atmosphere to the details of service, we believe quality is found in thoughtful decisions."
  },
  {
    number: "02",
    title: "Hospitality with purpose",
    description:
      "Genuine hospitality is about understanding what makes people comfortable, welcomed and valued. It is the foundation of every guest experience."
  },
  {
    number: "03",
    title: "Experiences worth sharing",
    description:
      "A restaurant should be more than a place to dine. It should provide the setting for conversations, celebrations and moments that become lasting memories."
  }
];

export default function AboutPage() {
  return (
    <main className="eylan-about">

      {/* HERO */}
      <section className="about-hero">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=90"
          alt="An elegant restaurant dining setting"
          fill
          priority
          sizes="100vw"
          className="about-hero-image"
        />

        <div className="about-hero-shade" />

        <div className="about-hero-inner">
          <div className="about-overline">
            <span />
            THE WORLD OF EYLAN
          </div>

          <h1>
            An expression
            <br />
            of <em>good living.</em>
          </h1>

          <p>
            Thoughtful dining. Considered hospitality.
            A setting created for the moments that matter.
          </p>

          <Link href="#introduction" className="about-hero-discover">
            DISCOVER EYLAN
            <ArrowDown size={15} />
          </Link>
        </div>

        <div className="about-hero-bottom">
          <span>OUR STORY</span>
          <span>01 / 04</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction" id="introduction">
        <div className="about-intro-left">
          <span className="about-label">01 — OUR STORY</span>

          <h2>
            More than
            <br />
            a dining
            <br />
            <em>destination.</em>
          </h2>
        </div>

        <Reveal className="about-intro-right">
          <span className="about-small-heading">
            THE EYLAN PHILOSOPHY
          </span>

          <p className="about-intro-lead">
            We believe exceptional dining is defined by the complete
            experience, not simply what arrives at the table.
          </p>

          <p>
            It is the atmosphere that welcomes you, the care behind every
            detail and the people who make each visit meaningful. At Eylan,
            these elements come together to create an experience that feels
            considered from beginning to end.
          </p>

          <p>
            Our approach is rooted in an appreciation for good food,
            thoughtful surroundings and the value of bringing people
            together.
          </p>

          <Link href="/reservations" className="about-inline-link">
            EXPERIENCE EYLAN
            <MoveUpRight size={16} />
          </Link>
        </Reveal>
      </section>

      {/* FEATURE IMAGE */}
      <section className="about-image-feature">
        <div className="about-feature-image">
          <Image
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=90"
            alt="Beautifully designed restaurant interior"
            fill
            sizes="100vw"
          />
        </div>

        <div className="about-feature-caption">
          <span>THE ART OF HOSPITALITY</span>
          <span>AN EYLAN EXPERIENCE</span>
        </div>
      </section>

      {/* HOSPITALITY */}
      <section className="about-hospitality">
        <Reveal className="about-hospitality-content">
          <span className="about-label">02 — OUR APPROACH</span>

          <h2>
            Hospitality
            <br />
            is an <em>art.</em>
          </h2>

          <p className="about-hospitality-lead">
            The difference is in how every detail comes together.
          </p>

          <p>
            We see hospitality as a responsibility to create an environment
            where guests feel welcome, comfortable and appreciated. It is
            reflected in the quality of the surroundings, the attention
            given to service and the consistency of the experience.
          </p>

          <p>
            We believe that the finest experiences are not forced. They are
            thoughtfully created, naturally delivered and remembered long
            after the visit.
          </p>
        </Reveal>

        <div className="about-hospitality-image">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90"
            alt="Warm restaurant interior prepared for guests"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <span>THE EXPERIENCE IS IN THE DETAILS</span>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-statement">
        <Image
          src="https://images.unsplash.com/photo-1556912996-6f8e3f1d5c9b?auto=format&fit=crop&w=1400&q=90"
          alt="An elegant dining experience"
          fill
          sizes="100vw"
        />

        <div className="about-statement-overlay" />

        <Reveal className="about-statement-content">
          <span className="about-label">03 — WHAT WE BELIEVE</span>

          <h2>
            The finest moments
            <br />
            are <em>shared.</em>
          </h2>

          <div className="about-statement-divider" />

          <p>
            Because the most meaningful experiences happen when
            good food and good company come together.
          </p>
        </Reveal>
      </section>

      {/* PRINCIPLES */}
      <section className="about-principles">
        <div className="about-principles-heading">
          <div>
            <span className="about-label">04 — OUR PRINCIPLES</span>
            <h2>
              What defines
              <br />
              <em>the experience.</em>
            </h2>
          </div>

          <p>
            The values behind our approach to dining, service
            and the experience we aim to create.
          </p>
        </div>

        <div className="about-principles-list">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.number}>
              <span className="about-principle-number">
                {principle.number}
              </span>

              <h3>{principle.title}</h3>

              <p>{principle.description}</p>

              <ArrowUpRight className="about-principle-icon" size={20} />
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="about-closing">
        <div className="about-closing-copy">
          <span className="about-label">YOUR NEXT EXPERIENCE</span>

          <h2>
            We look forward
            <br />
            to welcoming <em>you.</em>
          </h2>

          <p>
            Discover the Eylan experience and make your next
            gathering something worth remembering.
          </p>

          <Link href="/reservations" className="about-closing-button">
            MAKE A RESERVATION
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="about-closing-image">
          <Image
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Elegant hotel and restaurant interior"
            fill
            sizes="(max-width: 760px) 100vw, 45vw"
          />
        </div>
      </section>

    </main>
  );
}
