
import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const bookingReference = request.nextUrl.searchParams
      .get("reference")
      ?.trim()
      .toUpperCase();

    const email = request.nextUrl.searchParams
      .get("email")
      ?.trim()
      .toLowerCase();

    if (!bookingReference || !email) {
      return NextResponse.json(
        { message: "Enter your booking reference and email address." },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const reservation = await db.collection("reservations").findOne(
      {
        bookingReference,
        guestEmail: email,
      },
      {
        projection: {
          _id: 0,
          bookingReference: 1,
          guestName: 1,
          guestEmail: 1,
          reservationDate: 1,
          reservationTime: 1,
          guestCount: 1,
          status: 1,
          createdAt: 1,
        },
      }
    );

    if (!reservation) {
      return NextResponse.json(
        {
          message:
            "No reservation was found. Check your booking reference and email address.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      reservation: {
        bookingReference: reservation.bookingReference,
        name: reservation.guestName,
        email: reservation.guestEmail,
        reservationDate: reservation.reservationDate,
        reservationTime: reservation.reservationTime,
        partySize: reservation.guestCount,
        status: reservation.status,
        createdAt: reservation.createdAt?.toISOString?.() ?? null,
      },
    });
  } catch (error) {
    console.error("Reservation tracking error:", error);

    return NextResponse.json(
      { message: "Unable to retrieve your reservation. Please try again." },
      { status: 500 }
    );
  }
}
