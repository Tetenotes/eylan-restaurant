"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Reservation = {
    bookingReference: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    guestCount: number;
    reservationDate: string;
    reservationTime: string;
    specialRequests?: string;
    status: string;
    createdAt?: string;
};

const statuses = ["pending", "confirmed", "declined", "cancelled"];

export default function AdminReservationsPage() {
    const router = useRouter();
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [filter, setFilter] = useState("all");

    const loadReservations = useCallback(async () => {
        try {
            const response = await fetch("/api/admin/reservations", {
                cache: "no-store",
            });

            if (response.status === 401) {
                router.replace("/admin/login");
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Unable to load reservations.");
                return;
            }

            setReservations(data.reservations || []);
            setMessage("");
        } catch {
            setMessage("Unable to connect to the reservation database.");
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        loadReservations();
    }, [loadReservations]);

    async function updateStatus(
        bookingReference: string,
        status: string
    ) {
        setMessage("");

        try {
            const response = await fetch("/api/admin/reservations", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingReference, status }),
            });

            const data = await response.json();

            if (response.status === 401) {
                router.replace("/admin/login");
                return;
            }

            if (!response.ok) {
                setMessage(data.message || "Unable to update reservation.");
                return;
            }

            await loadReservations();
            setMessage(`Reservation ${bookingReference} updated.`);
        } catch {
            setMessage("Unable to update reservation.");
        }
    }

    async function logout() {
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
    }

    const visibleReservations =
        filter === "all"
            ? reservations
            : reservations.filter((reservation) => reservation.status === filter);

    const pendingCount = reservations.filter(
        (reservation) => reservation.status === "pending"
    ).length;

    return (
        <main className="admin-page">
            <header className="admin-header">
                <div>
                    <p className="admin-eyebrow">Administration</p>
                    <h1>Reservation Management</h1>
                    <p>Review guest requests and manage reservation statuses.</p>
                </div>

                <button className="logout-button" onClick={logout}>
                    Log out
                </button>
            </header>

            <section className="admin-summary">
                <div className="summary-card">
                    <span>Total reservations</span>
                    <strong>{reservations.length}</strong>
                </div>

                <div className="summary-card">
                    <span>Awaiting review</span>
                    <strong>{pendingCount}</strong>
                </div>

                <div className="summary-card">
                    <span>Confirmed</span>
                    <strong>
                        {reservations.filter((item) => item.status === "confirmed").length}
                    </strong>
                </div>
            </section>

            <section className="reservation-section">
                <div className="section-heading">
                    <div>
                        <h2>Guest reservations</h2>
                        <p>Review each request and update its status.</p>
                    </div>

                    <button className="refresh-button" onClick={loadReservations}>
                        Refresh
                    </button>
                </div>

                <div className="filter-row">
                    <label htmlFor="reservation-filter">Show reservations</label>
                    <select
                        id="reservation-filter"
                        value={filter}
                        onChange={(event) => setFilter(event.target.value)}
                    >
                        <option value="all">All reservations</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="declined">Declined</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                {message && <p className="admin-message">{message}</p>}

                {loading ? (
                    <p className="empty-message">Loading reservations...</p>
                ) : visibleReservations.length === 0 ? (
                    <p className="empty-message">No reservations found.</p>
                ) : (
                    <div className="reservation-list">
                        {visibleReservations.map((reservation) => (
                            <article
                                className="reservation-card"
                                key={reservation.bookingReference}
                            >
                                <div className="reservation-top">
                                    <div>
                                        <span className="reference-label">Booking reference</span>
                                        <h3>{reservation.bookingReference}</h3>
                                    </div>

                                    <span
                                        className={`status status-${reservation.status.toLowerCase()}`}
                                    >
                                        {reservation.status}
                                    </span>
                                </div>

                                <div className="reservation-details">
                                    <div>
                                        <span>Guest</span>
                                        <strong>{reservation.guestName}</strong>
                                    </div>
                                    <div>
                                        <span>Email</span>
                                        <strong>{reservation.guestEmail}</strong>
                                    </div>
                                    <div>
                                        <span>Phone</span>
                                        <strong>{reservation.guestPhone}</strong>
                                    </div>
                                    <div>
                                        <span>Guests</span>
                                        <strong>{reservation.guestCount}</strong>
                                    </div>
                                    <div>
                                        <span>Date</span>
                                        <strong>{reservation.reservationDate}</strong>
                                    </div>
                                    <div>
                                        <span>Time</span>
                                        <strong>{reservation.reservationTime}</strong>
                                    </div>
                                </div>

                                {reservation.specialRequests && (
                                    <div className="special-requests">
                                        <span>Special requests</span>
                                        <p>{reservation.specialRequests}</p>
                                    </div>
                                )}

                                <div className="reservation-actions">
                                    <label htmlFor={`status-${reservation.bookingReference}`}>
                                        Update status
                                    </label>

                                    <select
                                        id={`status-${reservation.bookingReference}`}
                                        value={reservation.status}
                                        onChange={(event) =>
                                            updateStatus(
                                                reservation.bookingReference,
                                                event.target.value
                                            )
                                        }
                                    >
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {status.charAt(0).toUpperCase() + status.slice(1)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <style jsx>{`
        .admin-page {
          min-height: 100vh;
          padding: 45px max(24px, calc((100% - 1180px) / 2));
          background: #1db884;
          color: #dd196a;
        }

        .admin-header,
        .section-heading,
        .reservation-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .admin-eyebrow,
        .reference-label {
          color: #98764a;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        h1 {
          margin: 8px 0;
          font-size: clamp(27px, 4vw, 36px);
        }

        .admin-header p:not(.admin-eyebrow),
        .section-heading p {
          color: #777;
        }

        button {
          cursor: pointer;
          border: 0;
          border-radius: 6px;
          font-weight: 600;
        }

        .logout-button,
        .refresh-button {
          padding: 12px 18px;
          background: #252522;
          color: white;
        }

        .admin-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin: 35px 0;
        }

        .summary-card,
        .reservation-card {
          padding: 22px;
          background: white;
          border: 1px solid #2b1fcf;
          border-radius: 9px;
        }

        .summary-card span,
        .reservation-details span,
        .special-requests span {
          display: block;
          margin-bottom: 8px;
          color: #777;
          font-size: 13px;
        }

        .summary-card strong {
          font-size: 30px;
        }

        .reservation-section {
          margin-top: 35px;
        }

        .filter-row,
        .reservation-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 22px 0;
        }

        select {
          padding: 10px 12px;
          border: 1px solid #2064e2;
          border-radius: 6px;
          background: white;
          font: inherit;
        }

        .reservation-list {
          display: grid;
          gap: 16px;
        }

        .reservation-top h3 {
          margin-top: 7px;
          font-size: 18px;
        }

        .status {
          padding: 7px 12px;
          border-radius: 20px;
          background: #2bb866;
          font-size: 12px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .status-pending {
          background: #bd5b0b;
          color: #8a5a00;
        }

        .status-confirmed {
          background: #2833c9;
          color: #176b37;
        }

        .status-declined,
        .status-cancelled {
          background: #c0180f;
          color: #a12a23;
        }

        .reservation-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 24px;
        }

        .reservation-details strong {
          overflow-wrap: anywhere;
          font-size: 14px;
        }

        .special-requests {
          margin-top: 22px;
          padding: 15px;
          background: #42bb12;
          border-radius: 6px;
        }

        .special-requests p {
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .reservation-actions {
          justify-content: flex-end;
          margin-bottom: 0;
        }

        .admin-message {
          margin: 15px 0;
          color: #176b37;
        }

        .empty-message {
          padding: 35px;
          text-align: center;
          color: #777;
          background: white;
          border-radius: 8px;
        }

        @media (max-width: 650px) {
          .admin-page {
            padding: 28px 16px;
          }

          .admin-header {
            align-items: flex-start;
          }

          .admin-summary {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .reservation-details {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .reservation-actions {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>
        </main>
    );
}