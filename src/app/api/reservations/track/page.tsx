
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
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
        reference,
        email,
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
      color: "text-green-700",
      background: "bg-green-50",
    },
    declined: {
      label: "Declined",
      description: "The restaurant could not accept this reservation.",
      icon: XCircle,
      color: "text-red-700",
      background: "bg-red-50",
    },
    cancelled: {
      label: "Cancelled",
      description: "This reservation has been cancelled.",
      icon: XCircle,
      color: "text-red-700",
      background: "bg-red-50",
    },
    pending: {
      label: "Pending",
      description: "Your request is awaiting restaurant review.",
      icon: Hourglass,
      color: "text-amber-700",
      background: "bg-amber-50",
    },
  };

  const currentStatus =
    statusDetails[status as keyof typeof statusDetails] ||
    statusDetails.pending;

  const StatusIcon = currentStatus.icon;

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 py-16">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/reservations"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to reservations
        </Link>

        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
            Guest services
          </p>

          <h1 className="mb-4 text-4xl font-serif text-gray-900">
            Track Your Reservation
          </h1>

          <p className="mx-auto max-w-md text-sm leading-6 text-gray-600">
            Enter your booking reference and the email address used when
            submitting your reservation.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="reference"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Booking reference
              </label>

              <input
                id="reference"
                type="text"
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="EYL-E0A0E895"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-900"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-800"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-900"
              />
            </div>

            {message && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Search size={17} />
              {loading ? "Searching..." : "Track reservation"}
            </button>
          </form>
        </div>

        {reservation && (
          <section className="mt-7 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Booking reference
                </p>
                <h2 className="mt-1 text-xl font-semibold text-gray-900">
                  {reservation.bookingReference}
                </h2>
              </div>

              <div
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${currentStatus.background} ${currentStatus.color}`}
              >
                <StatusIcon size={16} />
                {currentStatus.label}
              </div>
            </div>

            <div
              className={`mb-6 rounded-lg p-4 text-sm ${currentStatus.background} ${currentStatus.color}`}
            >
              {currentStatus.description}
            </div>

            <div className="space-y-5">
              {reservation.name && (
                <div>
                  <p className="text-xs text-gray-500">Guest name</p>
                  <p className="mt-1 font-medium text-gray-900">
                    {reservation.name}
                  </p>
                </div>
              )}

              <div className="flex items-center gap-3">
                <CalendarDays className="text-gray-500" size={19} />
                <div>
                  <p className="text-xs text-gray-500">Reservation date</p>
                  <p className="font-medium text-gray-900">
                    {reservation.reservationDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="text-gray-500" size={19} />
                <div>
                  <p className="text-xs text-gray-500">Reservation time</p>
                  <p className="font-medium text-gray-900">
                    {reservation.reservationTime}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="text-gray-500" size={19} />
                <div>
                  <p className="text-xs text-gray-500">Party size</p>
                  <p className="font-medium text-gray-900">
                    {reservation.partySize} guests
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          Need assistance?{" "}
          <Link
            href="/visit"
            className="font-medium text-gray-900 underline underline-offset-4"
          >
            Contact us
          </Link>
        </p>
      </div>
    </main>
  );
}
