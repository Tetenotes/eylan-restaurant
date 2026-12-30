"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import "./track.css";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Hourglass,
} from "lucide-react";

type Reservation = {
  bookingReference: string;
  name?: string;
  reservationDate: string;
  reservationTime: string;
  partySize: number;
  status: string;
};

export default function TrackReservationPage() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setReservation(null);

    try {
      const params = new URLSearchParams({
        reference: reference.trim(),
        email: email.trim().toLowerCase(),
      });

      const response = await fetch(
        `/api/reservations/track?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Reservation could not be found.");
        return;
      }

      setReservation(data.reservation);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const status = reservation?.status?.toLowerCase() || "pending";

  const statusDetails = {
    confirmed: {
      label: "Confirmed",
      description: "Your reservation has been confirmed.",
      icon: CheckCircle2,
    },
    declined: {
      label: "Declined",
      description: "The restaurant could not accept this reservation.",
      icon: XCircle,
    },
    cancelled: {
      label: "Cancelled",
      description: "This reservation has been cancelled.",
      icon: XCircle,
    },
    pending: {
      label: "Pending",
      description: "Your request is awaiting restaurant review.",
      icon: Hourglass,
    },
  };

  const currentStatus =
    statusDetails[status as keyof typeof statusDetails] ||
    statusDetails.pending;

  const StatusIcon = currentStatus.icon;

  return (
    <main className="track-page">
      <div className="track-container">
        <Link href="/reservations" className="track-back">
          <ArrowLeft size={16} />
          Back to reservations
        </Link>

        <div className="track-heading">
          <p className="track-eyebrow">Guest services</p>

          <h1>Track Your Reservation</h1>

          <p>
            Enter your booking reference and the email address used when
            submitting your reservation.
          </p>
        </div>

        <div className="track-form-card">
          <form onSubmit={handleSubmit}>
            <div className="track-field">
              <label htmlFor="reference">Booking reference</label>

              <input
                id="reference"
                type="text"
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="EYL-E0A0E895"
                required
              />
            </div>

            <div className="track-field">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>

            {message && (
              <div className="track-message" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="track-submit"
            >
              <Search size={17} />
              {loading ? "Searching..." : "Track reservation"}
            </button>
          </form>
        </div>

        {reservation && (
          <section className="track-result">
            <div className="track-result-header">
              <div>
                <p className="track-reference-label">Booking reference</p>
                <h2 className="track-reference">
                  {reservation.bookingReference}
                </h2>
              </div>

              <div className={`track-status track-status-${status}`}>
                <StatusIcon size={16} />
                {currentStatus.label}
              </div>
            </div>

            <div className={`track-status-message track-status-${status}`}>
              {currentStatus.description}
            </div>

            <div className="track-details">
              {reservation.name && (
                <div className="track-detail">
                  <div className="track-detail-icon">
                    <Users size={19} />
                  </div>
                  <div>
                    <p className="track-detail-label">Guest name</p>
                    <p className="track-detail-value">{reservation.name}</p>
                  </div>
                </div>
              )}

              <div className="track-detail">
                <div className="track-detail-icon">
                  <CalendarDays size={19} />
                </div>
                <div>
                  <p className="track-detail-label">Reservation date</p>
                  <p className="track-detail-value">
                    {reservation.reservationDate}
                  </p>
                </div>
              </div>

              <div className="track-detail">
                <div className="track-detail-icon">
                  <Clock size={19} />
                </div>
                <div>
                  <p className="track-detail-label">Reservation time</p>
                  <p className="track-detail-value">
                    {reservation.reservationTime}
                  </p>
                </div>
              </div>

              <div className="track-detail">
                <div className="track-detail-icon">
                  <Users size={19} />
                </div>
                <div>
                  <p className="track-detail-label">Party size</p>
                  <p className="track-detail-value">
                    {reservation.partySize} guests
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <p className="track-footer">
          Need assistance?{" "}
          <Link href="/visit">Contact us</Link>
        </p>
      </div>
    </main>
  );
}
