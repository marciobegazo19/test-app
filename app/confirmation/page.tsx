// app/confirmation/page.tsx
"use client";
import { useEffect, useState } from "react";
import BookingConfirmation from "../../components/BookingConfirmation";

interface Booking {
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone?: string;
  specialRequests?: string;
}

export default function ConfirmationPage() {
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("currentBooking");
    if (saved) setBooking(JSON.parse(saved));
  }, []);

  if (!booking) {
    return (
      <main className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">No reservation found.</p>
      </main>
    );
  }

  return (
    <main>
      <BookingConfirmation booking={booking} />
    </main>
  );
}