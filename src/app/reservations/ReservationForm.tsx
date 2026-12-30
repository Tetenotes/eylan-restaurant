"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const reservationTimes = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function ReservationForm() {
  const [message, setMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setBookingReference("");
    setLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const reservation = {
      guestName: formData.get("guestName"),
      guestEmail: formData.get("guestEmail"),
      guestPhone: formData.get("guestPhone"),
      guestCount: Number(formData.get("guestCount")),
      reservationDate: formData.get("reservationDate"),
      reservationTime: formData.get("reservationTime"),
      specialRequests: formData.get("specialRequests"),
    };

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reservation),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Reservation could not be submitted.");
      }

      setMessage(
        "Your reservation request has been received. The restaurant will review it."
      );

      setBookingReference(result.bookingReference);
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="reservation-form-section section-pad" id="book">
      <div className="reservation-form-heading">
        <p className="eyebrow">Book your experience</p>

        <h2 className="display-heading">
          Save your place.
          <br />
          <em>We&apos;ll take care of the rest.</em>
        </h2>

        <p className="body-copy">
          Complete the form below to send your reservation request
          directly to our restaurant.
        </p>
      </div>

      <form className="reservation-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="guestName">Full name</label>
            <input
              id="guestName"
              name="guestName"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="guestEmail">Email address</label>
            <input
              id="guestEmail"
              name="guestEmail"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="guestPhone">Phone number</label>
            <input
              id="guestPhone"
              name="guestPhone"
              type="tel"
              placeholder="Your phone number"
              autoComplete="tel"
              maxLength={30}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="guestCount">Number of guests</label>
            <select
              id="guestCount"
              name="guestCount"
              defaultValue="2"
              required
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="reservationDate">Preferred date</label>
            <input
              id="reservationDate"
              name="reservationDate"
              type="date"
              min={getLocalDate()}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="reservationTime">Preferred time</label>
            <select
              id="reservationTime"
              name="reservationTime"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a time
              </option>

              {reservationTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="specialRequests">
              Dietary needs or special requests
            </label>

            <textarea
              id="specialRequests"
              name="specialRequests"
              rows={4}
              maxLength={1000}
              placeholder="Allergies, dietary restrictions, celebrations, or seating preferences..."
            />
          </div>
        </div>

        <div className="reservation-form-bottom">
          <p>
            Your request will be submitted to the restaurant for review.
            A booking is not confirmed until the restaurant approves it.
          </p>

          <button
            type="submit"
            className="button button-dark"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit reservation"}
            {!loading && <ArrowUpRight size={16} />}
          </button>
        </div>

        {message && (
          <div className="reservation-form-message" role="status">
            <p>{message}</p>

            {bookingReference && (
              <p>
                Booking reference: <strong>{bookingReference}</strong>
              </p>
            )}
          </div>
        )}
      </form>
    </section>
  );
}
