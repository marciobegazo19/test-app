// app/booking/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BookingForm from "../../components/BookingForm";
import BookingDetails from "../../components/BookingDetails";

export default function BookingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 2,
  });

  const handleFormContinue = (data: {
    date: string;
    time: string;
    guests: number;
  }) => {
    setFormData(data);
    setStep(2);
  };

  const handleDetailsConfirm = (data: {
    name: string;
    email: string;
    phone: string;
    specialRequests: string;
  }) => {
    // Guarda todo en localStorage
    const fullBooking = { ...formData, ...data };
    localStorage.setItem("currentBooking", JSON.stringify(fullBooking));
    router.push("/confirmation");
  };

  return (
    <main>
      {step === 1 ? (
        <BookingForm onContinue={handleFormContinue} />
      ) : (
        <BookingDetails onConfirm={handleDetailsConfirm} />
      )}
    </main>
  );
}