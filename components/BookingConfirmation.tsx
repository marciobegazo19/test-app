// components/booking/BookingConfirmation.tsx
import Link from "next/link";

interface BookingConfirmationProps {
  booking: {
    date: string;
    time: string;
    guests: number;
    name: string;
    email: string;
    phone?: string;
    specialRequests?: string;
  };
}

export default function BookingConfirmation({ booking }: BookingConfirmationProps) {
  const confirmationNumber = `LL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="px-6 py-10 flex flex-col items-center">

      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-[#495E57] flex items-center 
                      justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-900 text-center">
        Reservation Confirmed!
      </h2>
      <p className="text-gray-500 text-sm text-center mt-2 mb-8">
        We look forward to seeing you at Little Lemon.
      </p>

      {/* Booking Summary Card */}
      <div className="w-full bg-[#F4CE14]/20 border-2 border-[#F4CE14] 
                      rounded-xl p-5 mb-8">

        {/* Confirmation Number */}
        <div className="flex justify-between items-center pb-4 
                        border-b border-[#F4CE14]">
          <span className="text-sm text-gray-500">Confirmation</span>
          <span className="font-bold text-[#495E57]">{confirmationNumber}</span>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-3 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Date</span>
            <span className="text-sm font-medium text-gray-900">
              {formatDate(booking.date)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Time</span>
            <span className="text-sm font-medium text-gray-900">
              {booking.time}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Guests</span>
            <span className="text-sm font-medium text-gray-900">
              {booking.guests} {booking.guests === 1 ? "person" : "people"}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Name</span>
            <span className="text-sm font-medium text-gray-900">
              {booking.name}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Email</span>
            <span className="text-sm font-medium text-gray-900">
              {booking.email}
            </span>
          </div>

          {booking.phone && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Phone</span>
              <span className="text-sm font-medium text-gray-900">
                {booking.phone}
              </span>
            </div>
          )}

          {booking.specialRequests && (
            <div className="flex flex-col gap-1 pt-2 border-t border-[#F4CE14]">
              <span className="text-sm text-gray-500">Special requests</span>
              <span className="text-sm font-medium text-gray-900">
                {booking.specialRequests}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Email notice */}
      <p className="text-xs text-gray-400 text-center mb-8">
        A confirmation has been sent to{" "}
        <span className="font-medium text-gray-600">{booking.email}</span>
      </p>

      {/* Buttons */}
      <div className="w-full flex flex-col gap-3">
        <Link
          href="/"
          className="w-full py-4 bg-[#495E57] text-white font-semibold
                     rounded-lg hover:bg-[#3a4d47] transition-colors
                     duration-200 text-lg text-center"
        >
          Back to Home
        </Link>

        <button
          onClick={() => window.print()}
          className="w-full py-4 bg-white text-[#495E57] font-semibold
                     rounded-lg border-2 border-[#495E57] hover:bg-gray-50
                     transition-colors duration-200 text-lg"
        >
          Print Reservation
        </button>
      </div>
    </div>
  );
}