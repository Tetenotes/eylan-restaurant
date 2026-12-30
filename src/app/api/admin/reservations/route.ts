import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

const allowedStatuses = [
  "pending",
  "confirmed",
  "declined",
  "cancelled",
];

export async function GET(request: NextRequest) {
  try {
    if (!isAdminAuthenticated(request)) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 }
      );
    }

    const db = await getDatabase();

    const reservations = await db
      .collection("reservations")
      .find(
        {},
        {
          projection: {
            _id: 0,
            bookingReference: 1,
            guestName: 1,
            guestEmail: 1,
            guestPhone: 1,
            guestCount: 1,
            reservationDate: 1,
            reservationTime: 1,
            specialRequests: 1,
            status: 1,
            createdAt: 1,
          },
        }
      )
      .sort({ createdAt: -1 })
      .limit(500)
      .toArray();

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("Admin reservations error:", error);

    return NextResponse.json(
      { message: "Unable to load reservations." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    if (!isAdminAuthenticated(request)) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { bookingReference, status } = await request.json();

    if (
      !bookingReference ||
      !allowedStatuses.includes(String(status).toLowerCase())
    ) {
      return NextResponse.json(
        { message: "Invalid reservation update." },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const result = await db.collection("reservations").updateOne(
      { bookingReference: String(bookingReference).trim().toUpperCase() },
      {
        $set: {
          status: String(status).toLowerCase(),
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Reservation not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Reservation updated successfully.",
    });
  } catch (error) {
    console.error("Admin reservation update error:", error);

    return NextResponse.json(
      { message: "Unable to update reservation." },
      { status: 500 }
    );
  }
}