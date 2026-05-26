// components/booking/BookingDetails.tsx
"use client";
import { useState } from "react";

interface BookingDetailsProps {
  onConfirm: (data: {
    name: string;
    email: string;
    phone: string;
    specialRequests: string;
  }) => void;
}

export default function BookingDetails({ onConfirm }: BookingDetailsProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Please enter a valid email";
    return newErrors;
  };

  const handleConfirm = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onConfirm({ name, email, phone, specialRequests });
  };

  const inputClass = (hasError?: string) =>
    `w-full p-3 bg-[#F4CE14]/30 border-2 rounded-lg
     focus:outline-none focus:border-[#495E57]
     transition-colors duration-200
     ${hasError ? "border-red-400" : "border-[#F4CE14]"}`;

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold mb-8">RESERVE A TABLE</h2>

      {/* Name */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Name
        </label>
        <input
          type="text"
          value={name}
          placeholder="Your full name"
          onChange={(e) => {
            setName(e.target.value);
            setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          className={inputClass(errors.name)}
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Email
        </label>
        <input
          type="email"
          value={email}
          placeholder="your@email.com"
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          className={inputClass(errors.email)}
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Phone
          <span className="text-gray-400 font-normal ml-1">(optional)</span>
        </label>
        <input
          type="tel"
          value={phone}
          placeholder="+1 234 567 8900"
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass()}
        />
      </div>

      {/* Special Requests */}
      <div className="mb-10">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Special requests
        </label>
        <textarea
          value={specialRequests}
          placeholder="Allergies, occasion, seating preferences..."
          onChange={(e) => setSpecialRequests(e.target.value)}
          rows={4}
          className={`${inputClass()} resize-none`}
        />
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
        className="w-full py-4 bg-[#F4CE14] text-black font-semibold
                   rounded-lg hover:bg-yellow-300 transition-colors
                   duration-200 text-lg"
      >
        Confirm Booking
      </button>
    </div>
  );
}