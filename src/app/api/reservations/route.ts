
import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { getDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";

const allowedTimes = [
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const guestName = String(body.guestName || "").trim();
    const guestEmail = String(body.guestEmail || "").trim().toLowerCase();
    const guestPhone = String(body.guestPhone || "").trim();
    const guestCount = Number(body.guestCount);
    const reservationDate = String(body.reservationDate || "");
    const reservationTime = String(body.reservationTime || "");
    const specialRequests = String(body.specialRequests || "").trim();

    if (
      !guestName ||
      !guestEmail ||
      !guestPhone ||
      !reservationDate ||
      !reservationTime
    ) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (
      guestName.length > 100 ||
      guestEmail.length > 254 ||
      guestPhone.length > 30 ||
      specialRequests.length > 1000
    ) {
      return NextResponse.json(
        { message: "One or more fields are too long." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(reservationDate)) {
      return NextResponse.json(
        { message: "Please select a valid reservation date." },
        { status: 400 }
      );
    }

    const parsedDate = new Date(`${reservationDate}T12:00:00Z`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== reservationDate
    ) {
      return NextResponse.json(
        { message: "Please select a valid reservation date." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 8) {
      return NextResponse.json(
        { message: "Guest count must be between 1 and 8." },
        { status: 400 }
      );
    }

    if (!allowedTimes.includes(reservationTime)) {
      return NextResponse.json(
        { message: "Please select a valid reservation time." },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const reservations = db.collection("reservations");

    await reservations.createIndex(
      { bookingReference: 1 },
      { unique: true }
    );

    await reservations.createIndex({
      reservationDate: 1,
      reservationTime: 1,
      status: 1,
    });

    const bookingReference =
      `EYL-${randomBytes(4).toString("hex").toUpperCase()}`;

    const reservation = {
      bookingReference,
      guestName,
      guestEmail,
      guestPhone,
      guestCount,
      reservationDate,
      reservationTime,
      specialRequests,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await reservations.insertOne(reservation);

    return NextResponse.json(
      {
        success: true,
        message: "Your reservation request has been received.",
        bookingReference,
        status: "pending",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Reservation submission error:", error);

    return NextResponse.json(
      { message: "Unable to submit your reservation. Please try again." },
      { status: 500 }
    );
  }
}
