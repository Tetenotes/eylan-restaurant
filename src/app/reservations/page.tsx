import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import ReservationForm from "./ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Plan your visit to Eylan, explore dining charges, and request a reservation for your next dining experience.",
};

export default function ReservationsPage() {
  return (
    <>
      <section className="reservation-hero">
        <div className="reservation-hero-overlay" />

        <div className="reservation-hero-content">
          <p className="eyebrow light">
            Your Eylan experience begins here
          </p>

          <h1>
            Reservations
            <br />
            <em>& Guest Information</em>
          </h1>

          <p>
            Everything you need to know before joining us.
            We look forward to welcoming you to Eylan.
          </p>

          <a href="#book" className="button button-light">
            Make a reservation
            <ArrowUpRight size={16} />
          </a>
          <Link href="/reservations/track">
            Track Reservation
          </Link>
        </div>
      </section>

      <section className="reservation-intro section-pad">
        <div>
          <CalendarDays size={27} strokeWidth={1.2} />

          <p className="eyebrow">Planning your visit</p>

          <h2 className="display-heading">
            A few things
            <br />
            <em>to know before you arrive.</em>
          </h2>
        </div>

        <p className="body-large">
          At Eylan, we want every guest to enjoy a thoughtful and
          comfortable dining experience. We look forward to
          welcoming you.
        </p>
      </section>

      <ReservationForm />

      <section className="reservation-charges section-pad">
        <div className="reservation-charges-heading">
          <p className="eyebrow">Before you dine</p>

          <h2 className="display-heading">
            A little clarity.
            <br />
            <em>No surprises.</em>
          </h2>

          <p className="body-copy">
            Please review the following dining charges before
            your visit.
          </p>
        </div>

        <div className="charges-grid">
          <article className="charge-card">
            <span className="charge-number">01</span>
            <h3>Service charge</h3>
            <p className="charge-price">20%</p>
            <p>
              Calculated on the pre-tax food and beverage subtotal.
            </p>
          </article>

          <article className="charge-card">
            <span className="charge-number">02</span>
            <h3>Corkage fee</h3>
            <p className="charge-price">$50</p>
            <p>
              Per 750ml bottle brought by a guest, subject to restaurant
              approval and applicable restrictions.
            </p>
          </article>

          <article className="charge-card">
            <span className="charge-number">03</span>
            <h3>Late cancellation / no-show</h3>
            <p className="charge-price">$25</p>
            <p>
              Per guest for late cancellations or missed reservations,
              subject to the restaurant&apos;s cancellation policy.
            </p>
          </article>
        </div>
      </section>

      <section className="reservation-contact">
        <p className="eyebrow light">We are here to help</p>

        <h2>
          Have a question
          <br />
          <em>before your visit?</em>
        </h2>

        <p>
          For additional information or special requests,
          please get in touch with our restaurant team.
        </p>

        <Link href="/visit" className="text-link light-link">
          Contact Eylan
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="reservation-final">
        <p className="eyebrow">
          We look forward to seeing you
        </p>

        <h2 className="display-heading">
          Your table
          <br />
          <em>awaits.</em>
        </h2>

        <a href="#book" className="button button-dark">
          Request a reservation
          <ArrowUpRight size={16} />
        </a>
      </section>
    </>
  );
}
