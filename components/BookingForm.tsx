// components/booking/BookingForm.tsx
"use client";
import { useState } from "react";

const availableTimes = [
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
];

interface BookingFormProps {
  onContinue: (data: {
    date: string;
    time: string;
    guests: number;
  }) => void;
}

export default function BookingForm({ onContinue }: BookingFormProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState<{ date?: string; time?: string }>({});

  const validate = () => {
    const newErrors: { date?: string; time?: string } = {};
    if (!date) newErrors.date = "Please select a date";
    if (!time) newErrors.time = "Please select a time";
    return newErrors;
  };

  const handleContinue = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onContinue({ date, time, guests });
  };

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold mb-8">RESERVE A TABLE</h2>

      {/* Date Picker */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Select Date
        </label>
        <div className="relative">
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setDate(e.target.value);
              setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            className={`w-full p-3 bg-[#F4CE14]/30 border-2 rounded-lg
                        focus:outline-none focus:border-[#495E57]
                        transition-colors duration-200
                        ${errors.date ? "border-red-400" : "border-[#F4CE14]"}`}
          />
        </div>
        {errors.date && (
          <p className="text-red-500 text-xs mt-1">{errors.date}</p>
        )}
      </div>

      {/* Time Select */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Select Time
        </label>
        <div className="relative">
          <select
            value={time}
            onChange={(e) => {
              setTime(e.target.value);
              setErrors((prev) => ({ ...prev, time: undefined }));
            }}
            className={`w-full p-3 bg-[#F4CE14]/30 border-2 rounded-lg
                        appearance-none focus:outline-none focus:border-[#495E57]
                        transition-colors duration-200
                        ${errors.time ? "border-red-400" : "border-[#F4CE14]"}`}
          >
            <option value="">Select a time...</option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {/* Chevron icon */}
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
        {errors.time && (
          <p className="text-red-500 text-xs mt-1">{errors.time}</p>
        )}
      </div>

      {/* Guests Stepper */}
      <div className="mb-10">
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Number of guests
        </label>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
            className="w-10 h-10 bg-[#495E57] text-white rounded-lg 
                       text-xl font-bold hover:bg-[#3a4d47] 
                       transition-colors duration-200 
                       flex items-center justify-center"
            aria-label="Decrease guests"
          >
            -
          </button>
          <span className="text-xl font-semibold w-8 text-center">
            {guests}
          </span>
          <button
            onClick={() => setGuests((prev) => Math.min(20, prev + 1))}
            className="w-10 h-10 bg-[#495E57] text-white rounded-lg 
                       text-xl font-bold hover:bg-[#3a4d47] 
                       transition-colors duration-200 
                       flex items-center justify-center"
            aria-label="Increase guests"
          >
            +
          </button>
        </div>
      </div>

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        className="w-full py-4 bg-[#495E57] text-white font-semibold 
                   rounded-lg hover:bg-[#3a4d47] transition-colors 
                   duration-200 text-lg"
      >
        Continue
      </button>
    </div>
  );
}