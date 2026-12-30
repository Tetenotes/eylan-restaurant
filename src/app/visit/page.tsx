```tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Clock3,
  Mail,
  Car,
  Navigation,
} from "lucide-react";
import "./visit.css";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Visit Eylan at The Villa Menlo Park. Find our address, opening hours, contact information and parking details.",
};

const openingHours = [
  { day: "Monday", hours: "5:00 PM – 9:00 PM" },
  { day: "Tuesday", hours: "5:00 PM – 9:00 PM" },
  { day: "Wednesday", hours: "5:00 PM – 9:00 PM" },
  { day: "Thursday", hours: "5:00 PM – 9:00 PM" },
  { day: "Friday", hours: "5:00 PM – 10:00 PM" },
  {
    day: "Saturday",
    hours: "11:30 AM – 1:45 PM · 5:00 PM – 10:00 PM",
  },
  {
    day: "Sunday",
    hours: "11:30 AM – 1:45 PM · 5:00 PM – 9:00 PM",
  },
];

const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=500+El+Camino+Real+Menlo+Park+CA+94025";

export default function VisitPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Come find us</p>

        <h1>
          We&apos;d love
          <br />
          <em>to see you.</em>
        </h1>

        <p className="page-intro">
          Join us at The Villa Menlo Park for a memorable dining
          experience. We look forward to welcoming you to Eylan.
        </p>
      </section>

      <section className="visit-grid section-pad">
        <div className="visit-item">
          <MapPin size={25} strokeWidth={1.5} />

          <p className="eyebrow">Location</p>
          <h2>Find Eylan</h2>

          <p className="body-copy">
            The Villa Menlo Park
            <br />
            500 El Camino Real
            <br />
            Menlo Park, CA 94025
          </p>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Get directions <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="visit-item">
          <Clock3 size={25} strokeWidth={1.5} />

          <p className="eyebrow">Opening hours</p>
          <h2>When to visit</h2>

          <div className="visit-hours">
            {openingHours.map((item) => (
              <div className="visit-hours-row" key={item.day}>
                <span>{item.day}</span>
                <span>{item.hours}</span>
              </div>
            ))}
          </div>

          <p className="body-copy">
            Hours may change on holidays. Please contact the restaurant
            before visiting to confirm special service times.
          </p>
        </div>

        <div className="visit-item">
          <Phone size={25} strokeWidth={1.5} />

          <p className="eyebrow">Contact</p>
          <h2>Get in touch</h2>

          <p className="body-copy">
            Have a question about your visit, dining arrangements, or
            an upcoming celebration? Our team is happy to help.
          </p>

          <div className="visit-contact-links">
            <a href="tel:+16504206866" className="text-link">
              <Phone size={15} />
              (650) 420-6866
            </a>

            <a href="mailto:info@eylan.com" className="text-link">
              <Mail size={15} />
              info@eylan.com
            </a>
          </div>
        </div>
      </section>

      <section className="visit-map-section section-pad">
        <div className="visit-map-heading">
          <div>
            <p className="eyebrow">Find your way</p>
            <h2>Located at The Villa.</h2>
            <p className="body-copy">
              500 El Camino Real, Menlo Park, CA 94025
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Open map <Navigation size={16} />
          </a>
        </div>

        <div className="visit-map">
          <iframe
            title="Map showing Eylan at The Villa Menlo Park"
            src="https://www.google.com/maps?q=500+El+Camino+Real,+Menlo+Park,+CA+94025&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <section className="visit-parking section-pad">
        <div className="visit-parking-icon">
          <Car size={25} strokeWidth={1.5} />
        </div>

        <div>
          <p className="eyebrow">Getting here</p>
          <h2>Parking information</h2>

          <p className="body-copy">
            Parking is available in the garage beneath Eylan. The
            entrance is near the intersection of El Camino Real and
            Middle Avenue. Follow the ramp into the garage, park, and
            use the elevator to reach the first-floor lobby. Eylan is
            through the large wooden door on your right.
          </p>
        </div>
      </section>

      <section className="visit-bottom">
        <p className="eyebrow light">Make an evening of it</p>

        <h2>
          We&apos;ll save you
          <br />
          <em>a seat.</em>
        </h2>

        <Link href="/reservations" className="text-link light-link">
          Reservations <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}
```
